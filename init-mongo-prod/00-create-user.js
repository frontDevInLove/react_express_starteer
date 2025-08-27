// init-mongo-prod/00-create-user.js.example
// СКОПИРУЙ этот файл как init-mongo-prod/00-create-user.js (без .example)
// и подставь реальные логин/пароль перед запуском прод-стека.

db = db.getSiblingDB('admin');

db.createUser({
  user: 'app_user',             // ← замени на реального
  pwd:  'change_me',            // ← замени на реального
  roles: [
    { role: 'readWrite', db: 'app_prod' } // ← если нужно другое имя БД — подставь
  ]
});

// (опционально) создадим БД и коллекции
db = db.getSiblingDB('app_prod');
