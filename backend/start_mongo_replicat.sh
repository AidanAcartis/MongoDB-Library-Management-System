#!/bin/bash

# Verify
# sudo lsof -i :27017

# Nettoyage des fichiers de lock (au cas où un arrêt brutal s'est produit)
rm -f ../../mongo/data/db1/mongod.lock
rm -f ../../mongo/data/db2/mongod.lock

sudo rm /tmp/mongodb-27017.sock


# Création du dossier log si besoin
mkdir -p ../../mongo/log

# Démarrage des instances en mode daemon
mongod --port 27017 \
  --dbpath ../../mongo/data/db1 \
  --replSet rs0 \
  --logpath ../../mongo/log/mongo1.log

mongod --port 27018 --dbpath ../../mongo/data/db2 --replSet rs0 \
  --logpath ../../mongo/log/mongo2.log


