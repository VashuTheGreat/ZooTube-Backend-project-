import pandas as pd
import numpy as np
import nltk
from nltk.stem import PorterStemmer
from nltk.corpus import stopwords
import pickle
import re
import json
from fastapi import FastAPI
import nltk
nltk.download("stopwords")


app=FastAPI()

ps=PorterStemmer()

stops = set(stopwords.words("english"))

async def clean_meaningless(text):
    cleaned_tokens = []
    for w in text.split():
        token = re.sub(r'[^a-zA-Z]', '', w).lower()
        if not token:
            continue
        if len(token) <= 2:
            continue
        if token not in stops and len(token) > 8:
            continue
        if token in stops:
            continue
        cleaned_tokens.append(ps.stem(token))
    return " ".join(cleaned_tokens)

data=pd.read_csv("cleaned_data.csv")

model=pickle.load(open("KNN.pkl","rb"))
vectorizer=pickle.load(open("vectorizer.pkl","rb"))


@app.get("/")
def hello():
    return {"message":"hello world"}

@app.get("/predict")
async def get_youtube_recommended_ids(query:str):
    query=await clean_meaningless(query)
    query= vectorizer.transform([query])
    _,ids= model.kneighbors(query)
    video_id=[]

    for id in ids[0]:
        video_id.append(data.iloc[id]['video_id'])


    return json.dumps(video_id)    

        


# if __name__ == "__main__":
#     import asyncio

#     v = asyncio.run(get_youtube_recommended_ids("Hello how are you"))
#     print(json.dumps(v))


    

