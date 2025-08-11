# hustlr-tecnical-assessment
Tecnical Assessment for the position of Backend Developer at Hustlr

# POSTMAN API DOCUMENTATION
https://www.postman.com/payload-administrator-11179507/hustlr-assessment/folder/skbp06v/products

# INSTALLATION
1. Install node.js
2. Install postgresql
3. Clone this repository
4. run npm run i 
5. create the .env file at the root of the project, following the .env template
6. create the /migrations/config/db-config.ts file at the root of the project, following the db-config.template.ts file
7. create a database with the DB_NAME name
8. Run npm run migrations:run
9. Run npm run start

# CURL 
1. Find all products

```
curl --location 'http://localhost:3000/products'
```

2. Find all products by apparel

```
curl --location 'http://localhost:8000/products?apparel=shirt'
```

3. Get one product by id

```
curl --location 'http://localhost:8000/products/{{productId}}'
```

4. Create a product
```
curl --location 'http://localhost:3000/products' \
--header 'Content-Type: application/json' \
--data '{
  "name": "Denim Jeans",
  "price": 59.99,
  "description": "Classic blue denim jeans",
  "apparel": "pants"
}'
```
