// import type { Meta, StoryObj } from '@storybook/nextjs-vite';
// import { RevenueChart } from '@/app/ui/dashboard/revenue-chart';
//
// const mockRevenue = [
//     { month: 'Jan', revenue: 2000 },
//     { month: 'Feb', revenue: 1800 },
//     { month: 'Mar', revenue: 2200 },
//     { month: 'Apr', revenue: 2500 },
//     { month: 'May', revenue: 2300 },
//     { month: 'Jun', revenue: 3200 },
//     { month: 'Jul', revenue: 3500 },
//     { month: 'Aug', revenue: 3700 },
//     { month: 'Sep', revenue: 2500 },
//     { month: 'Oct', revenue: 2800 },
//     { month: 'Nov', revenue: 3000 },
//     { month: 'Dec', revenue: 4800 },
// ];
//
// const meta: Meta<typeof RevenueChart> = {
//     title: 'Dashboard/RevenueChart',
//     component: RevenueChart,
//     parameters: {
//         layout: 'centered',
//         nextjs: {
//             appDirectory: true,
//         },
//     },
//     tags: ['autodocs'],
// };
//
// export default meta;
// type Story = StoryObj<typeof meta>;
//
// export const Default: Story = {
//     args: {
//         props: {
//             chartHeight: 350,
//             yAxisLabels: ['$0', '$1K', '$2K', '$3K', '$4K', '$5K'],
//             topLabel: 5000,
//             revenue: mockRevenue,
//         },
//     },
// };

import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {InvoicesPresentation} from '@/app/ui/invoices/invoices-presentation';
import {InvoicesTable} from "@/app/lib/definitions";

const meta: Meta<typeof InvoicesPresentation> = {
    title: 'Invoices/InvoicesTable',
    component: InvoicesPresentation,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockInvoicesData:InvoicesTable[] = [
    {
        id: '1',
        customer_id: '1',
        name: 'Evil Rabbit',
        email: 'evil@rabbit.com',
        image_url: '/customers/evil-rabbit.png',
        date: '2024-01-01',
        amount: 284000,
        status: 'paid',
    },
    {
        id: '2',
        customer_id: '2',
        name: 'Delba de Oliveira',
        email: 'delba@oliveira.com',
        image_url: '/customers/delba-de-oliveira.png',
        date: '2024-02-01',
        amount: 145000,
        status: 'pending',
    },
    {
        id: '3',
        customer_id: '3',
        name: 'Lee Robinson',
        email: 'lee@robinson.com',
        image_url: '/customers/lee-robinson.png',
        date: '2024-03-01',
        amount: 320000,
        status: 'paid',
    },
    {
        id: '4',
        customer_id: '4',
        name: 'Hector Simpson',
        email: 'hector@simpson.com',
        image_url: '/customers/hector-simpson.png',
        date: '2024-04-01',
        amount: 189000,
        status: 'pending',
    },
    {
        id: '5',
        customer_id: '5',
        name: 'Steven Tey',
        email: 'steven@tey.com',
        image_url: '/customers/steven-tey.png',
        date: '2024-05-01',
        amount: 432000,
        status: 'paid',
    },
];

export const Default: Story = {
    args: {
        invoices: mockInvoicesData,
    },
};


export const SingleMonth: Story = {
    args: {
        invoices: [{
            id: '1',
            customer_id: '1',
            name: 'Evil Rabbit',
            email: 'evil@rabbit.com',
            image_url: '/customers/evil-rabbit.png',
            date: '2024-01-01',
            amount: 2840.00,
            status: 'paid',
        }],
    },
};

export const EmptyData: Story = {
    args: {
        invoices: [],
    },
};

