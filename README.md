these are the list of curls

curl --location 'http://localhost:3000/analytics/cities' \
--header 'Content-Type: application/json' \
--data '{
    "cities": [
        "indore", "bhopal", "ahmedabad"
    ]
}'

curl --location 'http://localhost:3000/analytics/city/indore'

curl --location 'http://localhost:3000/analytics/logs/Indore'

curl --location 'http://localhost:3000/analytics/logs'
