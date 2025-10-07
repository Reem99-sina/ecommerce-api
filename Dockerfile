FROM node:22

# Set working directory
WORKDIR /app

# Copy package.json first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

EXPOSE 3000

CMD ["npm", "start"]
