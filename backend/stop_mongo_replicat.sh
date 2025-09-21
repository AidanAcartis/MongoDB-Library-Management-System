#!/bin/bash

mongod --port 27017 \
  --dbpath ~/Documents/lesson/Semestre_pair/Appli_mongo/mongo/data/db1 \
  --shutdown

mongod --port 27018 \
  --dbpath ~/Documents/lesson/Semestre_pair/Appli_mongo/mongo/data/db2 \
  --shutdown


