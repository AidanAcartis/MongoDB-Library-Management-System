#!/bin/bash

mongod --port 27017 \
  --dbpath ../../mongo/data/db1 \
  --shutdown

mongod --port 27018 \
  --dbpath ../../mongo/data/db2 \
  --shutdown


