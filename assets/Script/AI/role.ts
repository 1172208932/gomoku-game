class role {
    hum = 1;
    com = 2;
    empty = 0;
    reverse (r) {
        return r == 1 ? 2 : 1;
    }
}

export default new role();
