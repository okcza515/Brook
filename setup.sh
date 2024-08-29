#!/bin/bash

# Install system dependencies from requirements-ubuntu.txt
sudo xargs -a requirements-ubuntu.txt apt-get install -y

# Navigate to frontend directory and install npm packages
cd frontend/brook
npm install

# Navigate to backend directory
cd ../../backend

# Create a Python virtual environment
python3 -m venv venv

# Activate the virtual environment
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start PostgreSQL service
sudo service postgresql start

# Switch to the postgres user and execute SQL commands
sudo -u postgres psql <<EOF
CREATE USER brookuser WITH PASSWORD 'brookpassword';
GRANT ALL PRIVILEGES ON DATABASE brook TO brookuser;
EOF

# End of the script