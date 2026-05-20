import sys
import json
import pandas as pd
import numpy as np
from kmodes.kprototypes import KPrototypes
from kmodes.kmodes import KModes
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

def run_segmentation():
    try:
        # Read JSON from stdin
        input_str = sys.stdin.read()
        if not input_str.strip():
            print(json.dumps({"error": "No input data received."}))
            return

        payload = json.loads(input_str)
        input_data = payload.get("data", [])
        config = payload.get("config", {})

        if not input_data:
            print(json.dumps({"error": "Input dataset is empty."}))
            return

        df = pd.DataFrame(input_data)
        
        n_clusters = int(config.get("n_clusters", 2))
        numerical_cols = config.get("numerical_cols", [])
        categorical_cols = config.get("categorical_cols", [])
        
        # Clean numerical column list and categorical column list (remove empty/invalid keys)
        numerical_cols = [col for col in numerical_cols if col in df.columns]
        categorical_cols = [col for col in categorical_cols if col in df.columns]

        if not numerical_cols and not categorical_cols:
            # Fallback if no columns are selected: auto-detect types
            numerical_cols = df.select_dtypes(include=[np.number]).columns.tolist()
            categorical_cols = df.select_dtypes(exclude=[np.number]).columns.tolist()

        if not numerical_cols and not categorical_cols:
            print(json.dumps({"error": "No valid columns available for clustering."}))
            return

        # Prepare a copy of the dataframe with selected columns for fitting
        fit_df = df[numerical_cols + categorical_cols].copy()

        # Convert types appropriately
        for col in numerical_cols:
            fit_df[col] = pd.to_numeric(fit_df[col], errors='coerce').fillna(0)
        for col in categorical_cols:
            fit_df[col] = fit_df[col].astype(str).fillna("missing")

        # Select clustering algorithm based on column mix
        # Cap clusters to dataset size if needed
        n_clusters = min(n_clusters, len(df))

        if len(numerical_cols) > 0 and len(categorical_cols) > 0:
            # Mixed data -> K-Prototypes
            cat_indices = [fit_df.columns.get_loc(col) for col in categorical_cols]
            model = KPrototypes(n_clusters=n_clusters, init='Cao', verbose=0, random_state=42)
            clusters = model.fit_predict(fit_df, categorical=cat_indices)
        elif len(numerical_cols) > 0:
            # Only numerical data -> K-Means (StandardScaler fits better here)
            scaler = StandardScaler()
            scaled_num = scaler.fit_transform(fit_df[numerical_cols])
            model = KMeans(n_clusters=n_clusters, random_state=42, n_init='auto')
            clusters = model.fit_predict(scaled_num)
        else:
            # Only categorical data -> K-Modes
            model = KModes(n_clusters=n_clusters, init='Cao', verbose=0, random_state=42)
            clusters = model.fit_predict(fit_df[categorical_cols])

        df['Cluster'] = [int(c) for c in clusters]

        # --- PCA 2D Dimensionality Reduction for Visualizations ---
        try:
            processed_features = pd.DataFrame()
            
            # Scale numerical features
            if len(numerical_cols) > 0:
                scaler = StandardScaler()
                scaled_num = scaler.fit_transform(fit_df[numerical_cols])
                processed_features = pd.DataFrame(scaled_num, columns=numerical_cols)
            
            # One-hot encode categorical features
            if len(categorical_cols) > 0:
                cat_dummies = pd.get_dummies(fit_df[categorical_cols], drop_first=False)
                # Reset index to align concatenation
                cat_dummies = cat_dummies.reset_index(drop=True)
                if not processed_features.empty:
                    processed_features = pd.concat([processed_features, cat_dummies], axis=1)
                else:
                    processed_features = cat_dummies

            # Apply PCA
            if not processed_features.empty:
                n_feats = processed_features.shape[1]
                n_components = min(2, n_feats)
                pca = PCA(n_components=n_components, random_state=42)
                pca_coords = pca.fit_transform(processed_features)
                
                df['pca_x'] = pca_coords[:, 0]
                if n_components >= 2:
                    df['pca_y'] = pca_coords[:, 1]
                else:
                    df['pca_y'] = 0.0
            else:
                df['pca_x'] = 0.0
                df['pca_y'] = 0.0
        except Exception as pca_err:
            sys.stderr.write(f"PCA warning: {str(pca_err)}\n")
            df['pca_x'] = 0.0
            df['pca_y'] = 0.0

        # Output the result as JSON
        print(df.to_json(orient='records'))

    except Exception as e:
        print(json.dumps({"error": str(e)}))

if __name__ == "__main__":
    run_segmentation()