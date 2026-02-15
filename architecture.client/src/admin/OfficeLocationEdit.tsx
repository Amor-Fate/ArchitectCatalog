import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Input, Button,NumberInput } from '@mantine/core';
import '@mantine/core/styles.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './admin.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faPlus } from "@fortawesome/free-solid-svg-icons";
import { API_BASE_URL } from '../config/apiConfig';

interface Office {
    longitude: number,
    latitude: number,
    name: string,
    description: string
}

export default function OfficeLocation() {
    const [offices, setOffices] = useState<Office[]>();
    const navigate = useNavigate();

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        populateOffices();
    }, []);

    const updateOffice = (index: number, name: string, value: string | number) => {
        if (!offices) return;
        const updatedOffices = [...offices];
        updatedOffices[index] = {
            ...updatedOffices[index],
            [name]: value
        };
        setOffices(updatedOffices);
    }

    const removeOffice = (index: number) => {
        if(!offices) return
        const createdOffices = [...offices];
        createdOffices.splice(index, 1);
        setOffices(createdOffices);
    }
    const createEmptyElement = () => {
        let emptyElement = { latitude: 0, longitude: 0, name: "", description: ""};
        if(!offices){
            setOffices([emptyElement])
            return;
        }
        const addOfficeArray = [...offices, emptyElement]
        setOffices(addOfficeArray);
    }

    const renderOffice = (office: Office, index: number) => {
        return <>
            <div className="form-group" key={`office-${index}`}>
                <div className="socialEntryLabelDiv">
                    <label>Office Entry #{index + 1}</label>
                    <button 
                        className="removeSocialElement" 
                        onClick={() => removeOffice(index)}
                        type="button"
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </button>
                </div>

                <div className="form-row">
                    <Input
                        value={office.name}
                        onChange={(e) => updateOffice(index, 'name', e.target.value)}
                        placeholder="Office Name (e.g., Sofia Office)"
                        style={{ width: "100%", marginBottom: "10px" }}
                    />
                </div>

                <div className="form-row">
                    <Input
                        value={office.description}
                        onChange={(e) => updateOffice(index, 'description', e.target.value)}
                        placeholder="Description"
                        style={{ width: "100%", marginBottom: "10px" }}
                    />
                </div>

                <div className="form-row" style={{ display: "flex", gap: "10px" }}>
                    <NumberInput
                        label="Latitude"
                        value={office.latitude}
                        onChange={(value) => updateOffice(index, 'latitude', Number(value) || 0)}
                        placeholder="e.g., 42.6977"
                        min={-90}
                        max={90}
                        step={0.00000000000001}
                        decimalScale={14}
                        style={{ flex: 1 }}
                    />
                    
                    <NumberInput
                        label="Longitude"
                        value={office.longitude}
                        onChange={(value) => updateOffice(index, 'longitude', Number(value) || 0)}
                        placeholder="e.g., 23.3219"
                        min={-180}
                        max={180}
                        step={0.00000000000001}
                        decimalScale={14}
                        style={{ flex: 1 }}
                    />
                </div>
            </div>
        </>
    }

        const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/offices/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify(offices)
            });
            if (response.ok) {
                populateOffices();
                toast.success('Office Info saved successfully!');
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to save the office info!');
            }
        } catch (error) {
            console.error('Error saving office info:', error);
            toast.error('Error saving  info!');
        }

    }



    return (
        <div className="centered-limited-div social-info-editor">
            <button type="submit" className="btn-save" onClick={handleSubmit} style={{ marginRight: "5px" }}>Save</button>
            <br />
            {offices?.map((x, i) => renderOffice(x, i))}

            <div style={{ display: "flex", justifyContent: "center" }}>
                <Button className="addSocialElement" onClick={createEmptyElement}><FontAwesomeIcon icon={faPlus} /></Button><br />
            </div>

            <button type="submit" className="btn-save" onClick={handleSubmit} style={{ marginBottom: "20px" }}>Save</button>

            <ToastContainer
                aria-label=""
                position="bottom-center"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Flip}
            />

        </div>
    );

    async function populateOffices() {
        try {
            const response = await fetch(`${API_BASE_URL}/offices/list`, { method: 'POST' });
            if (response.ok) {
                const data = await response.json();
                setOffices(data);
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to load offices info!');
            }
        } catch (error) {
            console.error('Error loading offices info:', error);
            toast.error('Error loading offices info!');
        }
    }
}