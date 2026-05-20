import sys
import json
import pandas as pd
from kmodes.kprototypes import KPrototypes

def run_segmentation():
    try:
        input_data = json.loads(sys.argv[1])
        df = pd.DataFrame(input_data)

        categorical_cols = [2, 3]

        kproto = KPrototypes(n_clusters=2, init='Cao', verbose=0, random_state=42)
        clusters = kproto.fit_predict(df, categorical=categorical_cols)

        df['Cluster'] = clusters

        print(df.to_json(orient='records'))

    except Exception as e:
        print(json.dumps({"error": str(e)}))

if __name__ == "__main__":
    run_segmentation()