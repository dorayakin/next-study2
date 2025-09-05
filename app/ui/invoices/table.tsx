import {fetchFilteredInvoices} from '@/app/lib/data';
import {TablePresentation} from "@/app/ui/invoices/table-presentation";


export default async function InvoicesTable({
                                                query,
                                                currentPage,
                                            }: {
    query: string;
    currentPage: number;
}) {
    const invoices = await fetchFilteredInvoices(query, currentPage);

    return (
        <TablePresentation invoices={invoices}/>
    );
}
