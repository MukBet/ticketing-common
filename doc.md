npm init -y
установил имя пакета в жсон файле @имяорганизации/имяпакетаворганизации
теперь публикуем пакет в нашу организацию
нужно иметь гит репо и коммитед код, прежде чем публиковать пакет, так что сперва:
git init
git add .
git commit -m "Initial commit"
Теперь публикем:
npm publish --access public
если не авторизован в npm то:
npm login
и потом опять публикуем

tsc --init
npm install typescript del-cli --save-dev

# --save-dev для того что бы сказать что typescript, del-cli зависимости нужны только для разработки пакета где они

# устанавливаются, и они НЕ нужны если данный пакет добавляется куда то, в сервис или куда там, кому он нужен...

Потом куча настроек в файлах конфигов, добавил файлі, папки

Публикация новых правок, нового кода пакета:
git status
git add .
git commit -m "additional config"
меняем версию пакета
npm version patch
npm run build
npm publish

Потом мы просто перенесли с сервиса А папки, я сделал експорт всех файлов в нидексном, само собой оказалось что нет модулей типа "express-validator", ..., ставим все зависимости в этот пакет:
npm install express express-validator cookie-session jsonwebtoken @types/cookie-session @types/express @types/jsonwebtoken

В местах гже хочу использовать пакет делать:
npm install @motway_ticketing/common@latest

npm update @motway_ticketing/common

Проверка версии пакета внутри пода:
kubectl get pods
kubectl exec -it auth-depl-594579994b-q9qfv -- sh
cd /app/node_modules/@motway_ticketing/common
cat package.json
смотри version поле.

Іспользуй
npm run pub что бы сделать флоу:
git add . && git commit -m 'updates' && npm version patch && npm run build && npm publish

!!!!!!

npm install node-nats-streaming

!!!!!!
