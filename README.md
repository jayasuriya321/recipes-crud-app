# Recipes CRUD App

Simple REST API to manage recipes using Node.js, Express, and MongoDB (Mongoose).

## Features
- Create a recipe
- Read all recipes
- Read recipe by id
- Update recipe by id
- Delete recipe by id

## Tech
- Node.js, Express, Mongoose
- Validation with express-validator
- Error handling middleware
- Deployable to Render

## Setup
1. `git clone <repo>`
2. `cd recipes-app`
3. `cp .env.example .env` and set `MONGODB_URI`
4. `npm install`
5. `npm run dev` (for development)

## API Endpoints
Base URL: `http://localhost:5000/api/recipes`

- `POST /` — create recipe
- `GET /` — list recipes
- `GET /:id` — get recipe
- `PUT /:id` — update recipe
- `DELETE /:id` — delete recipe

## Postman
Import the Postman collection (see `postman/Recipes.postman_collection.json` if provided) and test endpoints.

## Deployment
Push to GitHub, connect repo in Render, set `MONGODB_URI` and `PORT` as env vars, and deploy.
