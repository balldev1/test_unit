<!-- docker-compose up -->
<!-- docker-compose up -d --build -->
<!-- exec table -->

docker exec -it unit_postgres psql -U postgres -d unitdb
\d users
\d companies
