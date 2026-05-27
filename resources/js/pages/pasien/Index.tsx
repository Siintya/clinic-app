import AppLayout from '@/layouts/app-layout';
import { Pasien, type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import React, { useEffect, useState } from "react";
import {
    Table,
    TableHeader,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@/components/ui/table"
import CustomPagination from '@/components/ui/custom-pagination';
import FormPasien from '@/pages/pasien/components/FormPasien';
import { handleChangePerPage } from '@/lib/utils';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, RefreshCcw } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Data Pasien',
        href: '/data-pasien',
    },
];

const Index = () => {

    type PageProps = {
        pasiens: {
            data: Pasien[];
            meta: any;
            links: any;
        };
    };

    const { pasiens } = usePage<PageProps>().props;
    const [search, setSearch] = useState('')
    const meta = pasiens.meta
    const path = meta.path

    useEffect(() => {
        console.log(pasiens);
    }, [])

    const searchData = (e: React.FormEvent) => {
        e.preventDefault()
        router.get(path, { search: search }, { preserveState: true, replace: true });
    }

    const clearSearch = () => {
        setSearch('')
        router.get(path, {}, { preserveState: true, replace: true });

    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Data Pasien" />
            <div className='flex items-center gap-x-5 mb-3'>
                <select className="border rounded-md px-2 py-2"
                    onChange={(e) => handleChangePerPage(parseInt(e.target.value), path)}
                >
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
                <div className="flex items-center gap-x-1 w-full">
                    <Input
                        type="text"
                        placeholder="Cari..."
                        className="max-w-lg"
                        onChange={(e) => setSearch(e.target.value)}
                        value={search}
                    />

                    <Button onClick={(e) => searchData(e)} size="sm">
                        <Search size={16} />
                    </Button>
                    <Button variant="outline" size="sm" onClick={clearSearch}>
                        <RefreshCcw size={16} />
                    </Button>
                </div>
                <FormPasien />
            </div>
            <Table>
                <TableHeader>
                    <TableHead className='w-10 text-center'>No</TableHead>
                    <TableHead>Nomor Pasien</TableHead>
                    <TableHead>Nama Lengkap</TableHead>
                    <TableHead>Jenis Kelamin</TableHead>
                    <TableHead>Usia</TableHead>
                    <TableHead className='w-32 text-center'>Opsi</TableHead>
                </TableHeader>
                <TableBody>
                    {pasiens.data.map((pasien: Pasien, index: number) => (
                        <TableRow key={index}>
                            <TableCell className='text-center'>{index + 1}</TableCell>
                            <TableCell>{pasien.nomor_pasien}</TableCell>
                            <TableCell>{pasien.nama_lengkap}</TableCell>
                            <TableCell>{pasien.jenis_kelamin}</TableCell>
                            <TableCell>{pasien.usia}</TableCell>
                            <TableCell>
                                <div>
                                    <FormPasien pasien={pasien} />
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div>
                <CustomPagination meta={meta}/>
            </div>
        </AppLayout>
    )
}

export default Index
