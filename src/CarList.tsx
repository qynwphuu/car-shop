import type { CarData } from "./types";
import { useState, useEffect, } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";

function CarList() {
    const [cars, setCars] = useState<CarData[]>([]);

    const columns: GridColDef<CarData>[] = [
        { field: 'brand', headerName: 'Brand', width: 130 },
        { field: 'model', headerName: 'Model', width: 130 },
        { field: 'color', headerName: 'Color', width: 130 },
        { field: 'fuel', headerName: 'Fuel', width: 90 },
        { field: 'modelYear', headerName: 'Year', width: 120 },
        { field: 'price', headerName: 'Price', width: 90 },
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

    useEffect(() => {
        getCars();
    }, []);

    return (
        <div style={{ width: "100%", height: 500 }}>
            <DataGrid
                rows={cars}
                columns={columns}
                getRowId={row =>  row._links.self.href}
                autoPageSize
            />
        </div>
    );
}

export default CarList;