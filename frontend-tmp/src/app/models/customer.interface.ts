export interface Customer {
    id: string;
    name: string;
    last_name: string;
    email: string;
    phone: string;
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
    created: string;
}