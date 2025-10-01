#!/bin/bash

# Verify
# sudo lsof -i :27017

# Cleaning lock files (in case a crash occurred)
rm -f ../../mongo/data/db1/mongod.lock
rm -f ../../mongo/data/db2/mongod.lock

sudo rm /tmp/mongodb-27017.sock

# Creation of the log file if necessary
mkdir -p ../../mongo/log

# Starting instances in daemon mode
mongod --port 27017 \
  --dbpath ../../mongo/data/db1 \
  --replSet rs0 \
  --logpath ../../mongo/log/mongo1.log

mongod --port 27018 --dbpath ../../mongo/data/db2 --replSet rs0 --logpath ../../mongo/log/mongo2.log


