export const getLocalStorageItem = (key: string) => {
    const localStorageItem = localStorage.getItem(key);

    return localStorageItem ? JSON.parse(localStorageItem) : null;
};

export const setLocalStorageItem = (key: string, item: any) => {
    return localStorage.setItem(key, JSON.stringify(item));
};
