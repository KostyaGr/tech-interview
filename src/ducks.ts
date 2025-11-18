import { data } from './data';

export const fetchData = (nameToSearch: string = ''): Promise<typeof data> => new Promise((resolve, reject) => {
    setTimeout(() => {
        const filteredData = data.filter(it => it.name.toLowerCase().includes(nameToSearch.toLowerCase()));
        if(filteredData.length > 0) {
            resolve(filteredData);
        } else {
            reject([]);
        }
    }, Math.floor(Math.random() * (5000 - 1500 + 1)) + 1500)
})