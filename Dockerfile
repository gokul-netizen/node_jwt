FROM node:22-alpine

WORKDIR /node_jwt

COPY package*.json  ./
RUN npm install 


COPY . .

EXPOSE 8000

CMD [ "npm" , "start" ]
