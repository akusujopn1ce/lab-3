export interface User {
    id: number;
    username: string;
    name: string;
}

export interface Order {
    id: number;
    title: string;
    price: number;
    status: 'New' | 'Processing' | 'Done';
}