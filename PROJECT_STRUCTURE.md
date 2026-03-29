# Roadmaps Project Structure

```text
Roadmaps/
|-- PROJECT_STRUCTURE.md
|-- SKILL.md
|-- README.md
|-- package.json
|-- package-lock.json
|-- server.js
|-- data/
|   |-- ai-ml.js
|   |-- Airflow.js
|   |-- bigquery.js
|   |-- cassandra.js
|   |-- databricks.js
|   |-- dbt.js
|   |-- excel.js
|   |-- git.js
|   |-- graphdb.js
|   |-- hadoop.js
|   |-- hive.js
|   |-- kafka.js
|   |-- ml.js
|   |-- mongodb.js
|   |-- powerbi.js
|   |-- python.js
|   |-- snowflake.js
|   |-- spark.js
|   |-- sql.js
|   |-- statistics.js
|   `-- vectordb.js
|-- public/
|   |-- index.html
|   |-- css/
|   `-- js/
|-- vite-project/
|   |-- .gitignore
|   |-- eslint.config.js
|   |-- index.html
|   |-- package.json
|   |-- package-lock.json
|   |-- README.md
|   |-- vite.config.js
|   |-- public/
|   |   |-- favicon.svg
|   |   `-- icons.svg
|   `-- src/
|       |-- App.css
|       |-- App.jsx
|       |-- index.css
|       |-- main.jsx
|       `-- assets/
|           |-- hero.png
|           |-- react.svg
|           `-- vite.svg
|-- {data,public/
`-- {data,public\{css,js}}
```

## Notes

- `server.js`, `public/`, and `data/` make up the active Express/WebSocket roadmap app.
- `vite-project/` is present as a separate Vite React scaffold.
- `{data,public/` and `{data,public\{css,js}}` are stray directories currently present in the repository.
