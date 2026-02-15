import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Select, Input, Button } from '@mantine/core';
import '@mantine/core/styles.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './admin.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faPlus } from "@fortawesome/free-solid-svg-icons";
import { SocialTypeArr } from "../enums/social.ts";
import { SocialItem } from '../types/interfaces'
import { API_BASE_URL } from '../config/apiConfig';

export default function ContactInfo() {
    const [socialElements, setSocialElements] = useState<SocialItem[]>();
    const navigate = useNavigate();

    const infoType = SocialTypeArr

    const addNewSocialElement = function () {
        setSocialElements([...(socialElements || []), { address: '', typeId: 1 }])
    }

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        populateContacts();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/misc/social/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify(socialElements)
            });
            if (response.ok) {
                populateContacts();
                toast.success('Social Info saved successfully!');
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to save the social info!');
            }
        } catch (error) {
            console.error('Error saving social info:', error);
            toast.error('Error saving social info!');
        }

    }

    return (
        <div className="centered-limited-div social-info-editor">
            <button type="submit" className="btn-save" style={{ marginRight: "5px" }} onClick={handleSubmit}>Save</button>
            <br />
            {
                (socialElements || []).map((x, currentIndex) =>
                    <div className="form-group" key={currentIndex}>
                        <div className="socialEntryLabelDiv">
                            <label>Social Entry</label>
                            <button className="removeSocialElement" onClick={() => {
                                const updatedElements = socialElements?.filter((_, index) => {
                                    return index != currentIndex;
                                });
                                setSocialElements(updatedElements);
                            }}><FontAwesomeIcon icon={faXmark} /></button>
                        </div>

                        <div className="form-row">
                            <Select
                                data={infoType ?? []}
                                searchable
                                onChange={(value) => {
                                    const updatedElements = socialElements?.map((item, index) =>
                                        index === currentIndex
                                            ? { ...item, typeId: parseInt(value || "1") }
                                            : item
                                    );
                                    setSocialElements(updatedElements);
                                }}
                                value={x.typeId.toString()}
                                readOnly={false}
                                placeholder="Select type"
                            />
                            <Input
                                value={x.address}
                                onChange={(event) => {
                                    if(infoType.filter(z => z.require == "http-check")
                                                .map(y => Number(y.value))
                                                .includes(x.typeId)){
                                        const protocolCheck = event.currentTarget.value.startsWith('https://') ||
                                                event.currentTarget.value.startsWith('http://');
                                        event.currentTarget.classList.remove('validation-error');
                                        if(!protocolCheck)
                                            event.currentTarget.classList.add('validation-error')
                                    }
                                    const updatedElements = socialElements?.map((item, index) =>
                                        index === currentIndex
                                            ? { ...item, address: event.currentTarget.value }
                                            : item
                                    );
                                    setSocialElements(updatedElements);
                                }}
                                placeholder="Enter contact information"
                                style={{ width: "100%" }}
                            />
                        </div>
                    </div>
                )
            }
            <div style={{ display: "flex", justifyContent: "center" }}>
                <Button className="addSocialElement" onClick={addNewSocialElement}><FontAwesomeIcon icon={faPlus} /></Button><br />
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

    async function populateContacts() {
        try {
            const response = await fetch(`${API_BASE_URL}/misc/social/list`, { method: 'POST' });
            if (response.ok) {
                const data = await response.json();
                setSocialElements(data);
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to load social info!');
            }
        } catch (error) {
            console.error('Error loading social info:', error);
            toast.error('Error loading social info!');
        }
    }
}