import AppLayout from '@/layouts/app-layout';
import { Pasien, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import React, { useEffect } from "react";
import {
    Table,
    TableHeader,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@/components/ui/table"
import CustomPagination from '@/components/ui/custom-pagination';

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
    const meta = pasiens.meta

    useEffect(() => {
        console.log(pasiens);
    }, [])

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Data Pasien" />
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
                            <TableCell></TableCell>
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
