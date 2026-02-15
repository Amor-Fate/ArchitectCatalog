import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Input, Button, Textarea } from '@mantine/core';
import '@mantine/core/styles.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './admin.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faPlus } from "@fortawesome/free-solid-svg-icons";
import { API_BASE_URL } from '../config/apiConfig';
import { Partner } from '../types/interfaces';


export default function Partners() {
    const [partners, setPartners] = useState<Partner[]>();
    const navigate = useNavigate();

    const addNewPartner = function () {
        setPartners([...(partners || []), { id: 0, name: '', photoUrl: '', description: '', websiteUrl: '', social: '', viewOrder: 0 }])
    }

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        populatePartners();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/misc/partners/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify(partners)
            });
            if (response.ok) {
                populatePartners();
                toast.success('Partners saved successfully!');
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to save partners!');
            }
        } catch (error) {
            console.error('Error saving partners:', error);
            toast.error('Error saving partners!');
        }
    }

    const handleInputChange = (currentIndex: number, field: keyof Partner, value: string | number) => {
        const updatedPartners = partners?.map((item, index) =>
            index === currentIndex
                ? { ...item, [field]: value }
                : item
        );
        setPartners(updatedPartners);
    }

    return (
        <div className="centered-limited-div partners-editor">
            <button type="submit" className="btn-save" style={{ marginRight: "5px" }} onClick={handleSubmit}>Save</button>
            <br />
            {
                (partners || []).map((partner, currentIndex) =>
                    <div className="form-group" key={currentIndex}>
                        <div className="socialEntryLabelDiv">
                            <label>Partner Entry</label>
                            <button className="removeSocialElement" onClick={() => {
                                const updatedPartners = partners?.filter((_, index) => {
                                    return index != currentIndex;
                                });
                                setPartners(updatedPartners);
                            }}><FontAwesomeIcon icon={faXmark} /></button>
                        </div>

                        <div className="form-row" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <label className="mantine-InputWrapper-label" style={{ width: "140px", flexShrink: 0 }}>Name</label>
                            <div style={{ flex: 1 }}>
                                <Input
                                    value={partner.name}
                                    onChange={(event) => handleInputChange(currentIndex, 'name', event.currentTarget.value)}
                                    placeholder="Enter partner name"
                                    style={{ width: "100%" }}
                                />
                            </div>
                        </div>

                        <div className="form-row" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <label
                                className="mantine-InputWrapper-label"
                                style={{ width: "140px", flexShrink: 0, alignSelf: "flex-start" }}
                            >
                                Description
                            </label>
                            <div style={{ flex: 1 }}>
                                <Textarea
                                    value={partner.description}
                                    onChange={(event) => handleInputChange(currentIndex, 'description', event.currentTarget.value)}
                                    placeholder="Enter description"
                                    style={{ width: "100%" }}
                                    rows={4}
                                />
                            </div>
                        </div>
                        <div
                            className="form-row"
                            style={{ display: "flex", alignItems: "center", gap: "24px" }}
                        >
                            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "12px" }}>
                                <label
                                    className="mantine-InputWrapper-label"
                                    style={{ width: "140px", flexShrink: 0 }}
                                >
                                    Photo URL
                                </label>
                                <div style={{ flex: 1 }}>
                                    <Input
                                        value={partner.photoUrl}
                                        onChange={(event) =>
                                            handleInputChange(currentIndex, "photoUrl", event.currentTarget.value)
                                        }
                                        placeholder="Enter photo URL"
                                        style={{ width: "100%" }}
                                    />
                                </div>
                            </div>

                            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "12px" }}>
                                <label
                                    className="mantine-InputWrapper-label"
                                    style={{ width: "140px", flexShrink: 0 }}
                                >
                                    Website URL
                                </label>
                                <div style={{ flex: 1 }}>
                                    <Input
                                        value={partner.websiteUrl}
                                        onChange={(event) =>
                                            handleInputChange(currentIndex, "websiteUrl", event.currentTarget.value)
                                        }
                                        placeholder="Enter website URL"
                                        style={{ width: "100%" }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div
                            className="form-row"
                            style={{ display: "flex", alignItems: "center", gap: "24px" }}
                        >
                            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "12px" }}>
                                <label
                                    className="mantine-InputWrapper-label"
                                    style={{ width: "140px", flexShrink: 0 }}
                                >
                                    Social
                                </label>
                                <div style={{ flex: 1 }}>
                                    <Input
                                        value={partner.social}
                                        onChange={(event) =>
                                            handleInputChange(currentIndex, "social", event.currentTarget.value)
                                        }
                                        placeholder="Enter social info"
                                        style={{ width: "100%" }}
                                    />
                                </div>
                            </div>

                            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "12px" }}>
                                <label
                                    className="mantine-InputWrapper-label"
                                    style={{ width: "140px", flexShrink: 0 }}
                                >
                                    View Order
                                </label>
                                <div style={{ flex: 1 }}>
                                    <Input
                                        type="number"
                                        value={partner.viewOrder}
                                        onChange={(event) =>
                                            handleInputChange(
                                                currentIndex,
                                                "viewOrder",
                                                parseInt(event.currentTarget.value) || 0
                                            )
                                        }
                                        placeholder="Enter view order"
                                        style={{ width: "100%" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            <div style={{ display: "flex", justifyContent: "center" }}>
                <Button className="addSocialElement" onClick={addNewPartner}><FontAwesomeIcon icon={faPlus} /></Button><br />
            </div>

            <button type="submit" className="btn-save" style={{ marginBottom: "20px" }} onClick={handleSubmit}>Save</button>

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

    async function populatePartners() {
        try {
            const response = await fetch(`${API_BASE_URL}/misc/partners/list`, { method: 'GET' });
            if (response.ok) {
                const data = await response.json();
                setPartners(data);
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to load partners!');
            }
        } catch (error) {
            console.error('Error loading partners:', error);
            toast.error('Error loading partners!');
        }
    }
}