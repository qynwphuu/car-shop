import type { CarData, Car } from "./types";
import { useState, useEffect, } from "react";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";
import { Button, Stack } from "@mui/material";
import AddCar from "./AddCar.tsx";

function CarList() {
    const [cars, setCars] = useState<CarData[]>([]);

    const columns: GridColDef<CarData>[] = [
        { field: 'brand', headerName: 'Brand', width: 130 },
        { field: 'model', headerName: 'Model', width: 130 },
        { field: 'color', headerName: 'Color', width: 130 },
        { field: 'fuel', headerName: 'Fuel', width: 90 },
        { field: 'modelYear', headerName: 'Year', width: 120 },
        { field: 'price', headerName: 'Price', width: 90 },
        
        // Delete button column
        {
            field: "_links.self.href",
            headerName: "",
            sortable: false,
            filterable: false,
            renderCell: (params: GridRenderCellParams) =>
                <Button
                    color="error"
                    size="small"
                    onClick={() => handleDelete(params.id as string)}>
                    Delete
                </Button>
        },
    ];

    const getCars = () => {
        fetch(import.meta.env.VITE_API_URL + '/cars')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch cars');
                }
                return response.json();
            })
            .then(data => setCars(data._embedded.cars))
            .catch(error => console.error('Error fetching cars:', error));
    }

    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure you want to delete this car?")) {
            fetch(id, {
                method: 'DELETE',
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Failed to delete car');
                    } else {
                        return response.json();
                    }
                })
                .then(() => getCars())
                .catch(error => console.error('Error deleting car:', error));
        }
    }

    const handleAdd = (newCar: Car) => {
        fetch(import.meta.env.VITE_API_URL + '/cars', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newCar)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to add car');
                }
                return response.json();
            })
            .then(() => getCars())
            .catch(error => console.error('Error adding car:', error));
    }


    useEffect(() => {
        getCars();
    }, []);

    return (
        <>
            <Stack direction="row" sx={{ mt: 2, mb: 2 }} >
                <AddCar handleAdd={handleAdd} />
            </Stack>
            <div style={{ width: "100%", height: 500 }}>
                <DataGrid
                    rows={cars}
                    columns={columns}
                    getRowId={row => row._links.self.href}
                    autoPageSize
                />
            </div>
        </>
    );
}

export default CarList;