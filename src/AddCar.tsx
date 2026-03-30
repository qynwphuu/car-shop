import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import type { Car } from './types';

type AddCarProps = {
    handleAdd: (car: Car) => void;
}

export default function AddCar(props: AddCarProps) {
    const [open, setOpen] = useState(false);
    const [car, setCar] = useState<Car>({
        brand: '',
        model: '',
        color: '',
        fuel: '',
        modelYear: new Date().getFullYear(),
        price: 0,
    });
    
    const handleClickOpen = () => {
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    }

    const handleSave = () => {
        props.handleAdd(car);
        setCar({
            brand: '',
            model: '',
            color: '',
            fuel: '',
            modelYear: new Date().getFullYear(),
            price: 0,
        });
        handleClose();
    };

    return (
        <>
            <Button variant="outlined" onClick={handleClickOpen}>
                Add Car
            </Button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Add Car</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Brand"
                        type="text"
                        fullWidth
                        value={car.brand}
                        onChange={(e) => setCar({ ...car, brand: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Model"
                        type="text"
                        fullWidth
                        value={car.model}
                        onChange={(e) => setCar({ ...car, model: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Color"
                        type="text"
                        fullWidth
                        value={car.color}
                        onChange={(e) => setCar({ ...car, color: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Fuel"
                        type="text"
                        fullWidth
                        value={car.fuel}
                        onChange={(e) => setCar({ ...car, fuel: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Model Year"
                        type="number"
                        fullWidth
                        value={car.modelYear}
                        onChange={(e) => setCar({ ...car, modelYear: parseInt(e.target.value) || 0 })}
                    />
                    <TextField
                        margin="dense"
                        label="Price"
                        type="number"
                        fullWidth
                        value={car.price}
                        onChange={(e) => setCar({ ...car, price: parseFloat(e.target.value) || 0 })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </>
    );

}