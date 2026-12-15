FROM node:20.11.1-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
CMD ["node", "--input-type=module", "-e", "import('./src/expenseTracker.js').then(() => console.log('Personal Expense Tracker ready'))"]
