#!/bin/bash

# Change directory back one folder to beable to run all script.
cd ..

# Check if a command exists, install if missing
ensure_installed() {
    command -v "$1" &>/dev/null || {
        echo "$1 is not installed. Installing..."
        sudo apt update && sudo apt install -y "$1"
    }
}

# Ensure 'dialog' is installed
ensure_installed dialog

# Function to install dependencies from a list
install_packages() {
    local packages=("$@")
    for package in "${packages[@]}"; do
        sudo apt-get install -y "$package"
    done
}

# Function to uninstall dependencies from a list
uninstall_packages() {
    local packages=("$@")
    for package in "${packages[@]}"; do
        sudo apt-get remove -y "$package"
    done
    sudo apt autoremove -y
}

install_dependencies() {
    sudo xargs -a requirements-ubuntu.txt apt-get install -y
}

install_frontend() {
    pushd frontend/brook || exit
    npm install
    popd || exit
}

install_backend() {
    ensure_installed python3.11-venv
    pushd backend || exit
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    popd || exit
}

setup_database() {
    sudo service postgresql start
    sudo -u postgres psql -f script/database/create_role.sql
}

setup_nginx() {
    install_packages nginx
    [ -f /etc/nginx/sites-available/default ] && mkdir -p ~/.backup/nginx/ && sudo cp /etc/nginx/sites-available/default ~/.backup/nginx/default.bak
    sudo cp config/reverse-proxy.conf /etc/nginx/sites-available/default
    sudo service nginx restart
}

create_symlink() {
    printf "\033c"
    echo "$(pwd)"
    local BASE_DIR
    while true; do
        read -p "Is the current working directory the root of your project? (Default: Yes) [Y/n]: " confirm
        confirm=${confirm:-y}
        case "$confirm" in
        [Yy]*)
            BASE_DIR=$(pwd)
            break
            ;;
        [Nn]*)
            read -p "Please enter the absolute path to the project directory: " project_path
            BASE_DIR="$project_path"
            break
            ;;
        *) echo "Invalid input. Please enter 'Y' for Yes or 'N' for No." ;;
        esac
    done
    BASE_DIR=${BASE_DIR//\'/}
    BASE_DIR=${BASE_DIR//\"/}
    sudo ln -sf "$BASE_DIR/backend/" "$BASE_DIR/backend/venv/lib/python3.11/site-packages/brook"
    echo -e "Symbolic link created: $BASE_DIR/backend/venv/lib/python3.11/site-packages/brook -> $BASE_DIR/backend"
}

reset_system() {
    uninstall_all
    install_all
}

start_frontend() {
    pushd frontend/brook || exit
    npm start
    popd || exit
}

start_backend() {
    pushd backend || exit
    source venv/bin/activate
    flask --app BrookBackendApplication run --host=0.0.0.0 --port=5000
    popd || exit
}

manage_nginx() {
    local action="$1"
    sudo service nginx "$action"
    echo "Nginx ${action}ed."
}

uninstall_all() {
    uninstall_dependencies
    uninstall_frontend
    uninstall_backend
    delete_database
    uninstall_nginx
}

delete_database() {
    sudo service postgresql stop
    sudo -u postgres psql <<EOF
DROP DATABASE IF EXISTS brook;
DROP USER IF EXISTS brookuser;
EOF
}

install_all() {
    install_dependencies
    install_frontend
    install_backend
    setup_database
    setup_nginx
    create_symlink
}

uninstall_dependencies() {
    sudo xargs -a requirements-ubuntu.txt apt-get remove --purge -y
    sudo apt-get autoremove -y
    sudo apt-get clean
}

uninstall_frontend() {
    pushd frontend/brook || exit
    rm -rf node_modules
    popd || exit
}

uninstall_backend() {
    pushd backend || exit
    rm -rf venv
    popd || exit
}

# Menus

install_menu() {
    local options=(
        1 "Install all"
        2 "Install dependencies"
        3 "Install frontend"
        4 "Install backend"
        5 "Setup database"
        6 "Setup Nginx"
        7 "Setup backend local package"
        0 "Go back to main menu"
    )
    while true; do
        local install_choice
        install_choice=$(dialog --clear --title "Install Menu" --menu "Select an option to install:" 15 50 8 "${options[@]}" 3>&1 1>&2 2>&3)
        [ $? -ne 0 ] && break
        case $install_choice in
        1) install_all ;;
        2) install_dependencies ;;
        3) install_frontend ;;
        4)
            install_backend
            create_symlink
            ;;
        5) setup_database ;;
        6) setup_nginx ;;
        7) create_symlink ;;
        0) break ;;
        *) dialog --msgbox "Invalid option. Please try again." 6 40 ;;
        esac
    done
}

nginx_menu() {
    local options=(
        1 "Start"
        2 "Stop"
        3 "Restart"
        0 "Back"
    )
    while true; do
        local nginx_choice
        nginx_choice=$(dialog --clear --title "Nginx Menu" --menu "Select an action:" 15 50 4 "${options[@]}" 3>&1 1>&2 2>&3)
        [ $? -ne 0 ] && break
        case $nginx_choice in
        1) manage_nginx start ;;
        2) manage_nginx stop ;;
        3) manage_nginx restart ;;
        0) break ;;
        *) dialog --msgbox "Invalid option. Please try again." 6 40 ;;
        esac
    done
}

service_menu() {
    local options=(
        1 "Frontend"
        2 "Backend"
        3 "Nginx"
        0 "Back"
    )
    while true; do
        local service_choice
        service_choice=$(dialog --clear --title "Service Menu" --menu "Select a service to manage:" 15 50 4 "${options[@]}" 3>&1 1>&2 2>&3)
        [ $? -ne 0 ] && break
        case $service_choice in
        1) start_frontend ;;
        2) start_backend ;;
        3) nginx_menu ;;
        0) break ;;
        *) dialog --msgbox "Invalid option. Please try again." 6 40 ;;
        esac
    done
}

main_menu() {
    local options=(
        1 "Install"
        2 "Uninstall all"
        3 "Reset system"
        4 "Delete database"
        5 "Setup Nginx"
        6 "Uninstall Nginx"
        7 "Services"
        0 "Exit"
    )
    while true; do
        local choice
        choice=$(dialog --clear --title "Main Menu" --menu "Select an option:" 15 50 8 "${options[@]}" 3>&1 1>&2 2>&3)
        [ $? -ne 0 ] && break
        case $choice in
        1) install_menu ;;
        2) uninstall_all ;;
        3) reset_system ;;
        4) delete_database ;;
        5) setup_nginx ;;
        6) uninstall_nginx ;;
        7) service_menu ;;
        0)
            echo "Exiting..."
            break
            ;;
        *) dialog --msgbox "Invalid option. Please try again." 6 40 ;;
        esac
    done
    clear
}

# Start the main menu
main_menu
