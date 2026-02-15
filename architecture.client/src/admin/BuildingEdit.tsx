import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
//import { confirmAlert } from 'react-confirm-alert';

import { MultiSelect, Select } from '@mantine/core';
import '@mantine/core/styles.css';

import { Modal } from "../components/Modal";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from "react-router-dom";
import "./BuildingEdit.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";

import Editor from 'react-simple-wysiwyg';
import "./admin.css";
import { API_BASE_URL } from '../config/apiConfig';


interface BCategory {
    id: number,
    name: string,
    viewOrder: number,
    isActive: boolean
}

interface BStatus {
    id: number,
    name: string
}

interface BuildingElementDetails {
    id: number,
    text: string | null,
    url: string | null,
    viewOrder: number,
    isActive: boolean,
    buildingId: number,
    typeId: number,
}

interface BuildingElement {
    id: number,
    name: string,
    location: string,
    year: number,
    client: string,
    statusId: number,
    categories: number[],
    details: BuildingElementDetails[],
    viewOrder: number,
    isActive: boolean,
    icon: string
}

interface SelectOption {
    value: string;
    label: string;
}

const BuildingEdit = () => {
    const { id } = useParams<{ id: string }>();
    const [currentBuilding, setCurrentBuilding] = useState<BuildingElement>();
    const [categoriesList, setCategoriesList] = useState<SelectOption[]>();
    const [statusList, setStatusList] = useState<SelectOption[]>();
    const [currentBuildingDetail, setCurrentBuildingDetail] = useState<BuildingElementDetails>();
    const [showModalEditBuildingDetail, setshowModalEditBuildingDetail] = useState<boolean>();
    const navigate = useNavigate();

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        getCategories();
        getStatuses();
        getBuilding(id);
    }, []);

    const preventDefaultOnEnter = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    }

    const handleAddClick = () => {
        const minId = Math.min(...(currentBuilding?.details?.map(d => d.id) || [0]));
        const tmp: BuildingElementDetails = {
            id: minId < 0 ? minId - 1 : -1,
            text: "",
            url: "",
            viewOrder: 0,
            isActive: true,
            buildingId: currentBuilding?.id || 0,
            typeId: 1
        }
        setCurrentBuildingDetail(tmp);
        setshowModalEditBuildingDetail(true);

    }

    const handleCloseModalEditBuildingDetail = () => {
        setshowModalEditBuildingDetail(false);
        setCurrentBuildingDetail(undefined);
    }

    const handleEditClick = function (item: BuildingElementDetails) {
        return () => {
            setshowModalEditBuildingDetail(true);
            setCurrentBuildingDetail({ ...item });
        }
    }

    const handleDeleteClick = function (item: BuildingElementDetails) {
        return () => {
            confirmAlert({
                title: 'Confirm Delete',
                message: `Are you sure you want to delete this detail?`,
                buttons: [
                    {
                        label: 'Yes',
                        onClick: () => deleteBuildingDetail(item.id)
                    },
                    {
                        label: 'No',
                        onClick: () => { }
                    }
                ]
            });
        }
    }

    const deleteBuildingDetail = async (id: number) => {
        if (currentBuilding?.details) {
            const updatedDetails = currentBuilding.details.filter(detail => detail.id !== id);
            setCurrentBuilding({
                ...currentBuilding,
                details: updatedDetails
            });
        }
    }

    const updateBuilding = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        if (!currentBuilding)
            return;
        setCurrentBuilding({
            ...currentBuilding,
            [name]: type === 'checkbox' ?
                checked :
                type === 'number' ?
                    Number(value) :
                    value
        });
    }
    const handleCategoriesChange = (value: string[] | null) => {
        if (!currentBuilding) return;
        setCurrentBuilding({ ...currentBuilding, categories: value?.map(Number) || [] })
    }
    const handleStatusChange = (value: string | null) => {
        if (!currentBuilding) return;
        setCurrentBuilding({ ...currentBuilding, statusId: value ? Number(value) : 0 })
    };

    const changeDetailType = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id } = e.target;
        const isImageSelected = id.endsWith("2");
        const isVideoSelected = id.endsWith("3");
        if (currentBuildingDetail)
            if (isImageSelected) {
                setCurrentBuildingDetail({ ...currentBuildingDetail, typeId: 2 });
                return;
            } else if (isVideoSelected) {
                setCurrentBuildingDetail({ ...currentBuildingDetail, typeId: 3 });
                return;
            } else {
                setCurrentBuildingDetail({ ...currentBuildingDetail, typeId: 1 });
            }
    }

    const updateBuildingDetail = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        if (!currentBuildingDetail)
            return;
        setCurrentBuildingDetail({
            ...currentBuildingDetail,
            [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value
        });
    }
    const updateBuildingDetailText = (e: any) => {
        const { name, value } = e.target;
        if (!currentBuildingDetail)
            return;
        setCurrentBuildingDetail({
            ...currentBuildingDetail,
            [name]: value
        });
    }

    const handleSubmitBuildingDetails = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentBuildingDetail || !currentBuilding) return;

        if (currentBuildingDetail.typeId == 1) {
            if ((currentBuildingDetail?.text?.length || 0) < 3) {
                toast.error("Text must be at least 3 characters long!");
                return;
            }
            if ((currentBuildingDetail?.text?.length || 0) > 5000) {
                toast.error("Text cannot exceed 5000 characters!");
                return;
            }

        } else if (currentBuildingDetail.typeId == 2) {

        }

        const updatedDetails = [...currentBuilding.details];
        const existingDetailIndex = updatedDetails.findIndex(detail => detail.id === currentBuildingDetail.id);
        if (existingDetailIndex >= 0)
            updatedDetails[existingDetailIndex] = { ...currentBuildingDetail };
        else
            updatedDetails.push({ ...currentBuildingDetail });
        updatedDetails.sort((a, b) => a.viewOrder - b.viewOrder);
        updatedDetails.forEach((detail, index) => {
            detail.viewOrder = index + 1;
        });
        setCurrentBuilding({
            ...currentBuilding,
            details: updatedDetails
        });

        setshowModalEditBuildingDetail(false);
        setCurrentBuildingDetail(undefined);

    }

    const SaveBuilding = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/buildings/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify(currentBuilding)
            });
            if (response.ok) {
                const status = await response.json();
                if (status.success) {
                    toast.success(status.message);
                    setTimeout(NavigateToBuildingList, 3 * 1000);
                    return;
                }
                toast.error(status.message);

            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to save the building!');
            }
        } catch (error) {
            console.error('Error saving building:', error);
            toast.error('Error saving building!');
        }


    }

    const NavigateToBuildingList = () => {
        navigate("/admin/building/list");
    }
    const refactoredTxtLength = 150;
    const refactorText = (txt: string) => {
        let sanitizedText = txt.replace(/<[^>]*>/g, '');
        if (sanitizedText.length > refactoredTxtLength)
            return sanitizedText.substring(0, refactoredTxtLength) + "...";
        return sanitizedText;
    }

    return (
        <div className="building-edit centered-limited-div">
            <div className="txt-right">
                <button type="button" className="btn-save" style={{ marginRight: "5px" }} onClick={SaveBuilding}>Save</button>
                <button type="button" className="btn-cancel" onClick={NavigateToBuildingList}>Back</button>
            </div>
            <h2>BUILDING EDIT</h2>
            <hr></hr>
            <form>
                <div className="form-group">
                    <label htmlFor="name">Name(*):</label>
                    <input
                        type="text"
                        name="name"
                        value={currentBuilding?.name}
                        onChange={updateBuilding}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="name">Building Icon(*):</label>
                    <input
                        type="text"
                        name="icon"
                        value={currentBuilding?.icon}
                        onChange={updateBuilding}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="client">Client:</label>
                    <input
                        id="client"
                        type="text"
                        name="client"
                        value={currentBuilding?.client}
                        onChange={updateBuilding} />
                </div>
                <div className="form-group">
                    <label htmlFor="location">Location:</label>
                    <input
                        id="location"
                        type="text"
                        name="location"
                        value={currentBuilding?.location}
                        onChange={updateBuilding} />
                </div>
                <div className="form-group">
                    <label htmlFor="year">Year:</label>
                    <input
                        type="number"
                        id="year"
                        name="year"
                        value={currentBuilding?.year}
                        onChange={updateBuilding}
                        min={1990}
                        max={2100}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="category">Category(*):</label>
                    <MultiSelect
                        data={categoriesList ?? []}
                        searchable
                        clearable
                        value={(currentBuilding?.categories ?? []).map(String)}
                        onChange={handleCategoriesChange}
                        placeholder="Select categories..."
                        nothingFoundMessage="No categories"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="status">Status:</label>
                    <Select
                        id="status"
                        data={statusList ?? []}
                        searchable
                        clearable
                        value={currentBuilding?.statusId ? String(currentBuilding.statusId) : null}
                        onChange={handleStatusChange}
                        placeholder="Select status..."
                        nothingFoundMessage="No statuses"
                    />
                </div>
                <div className="form-group" style={{ display: "flex", flexDirection: "row" }}>
                    <label htmlFor="isActive">Is Active:</label>
                    <input id="isActive" type="checkbox" name="isActive"
                        onChange={updateBuilding}
                        checked={currentBuilding?.isActive}></input>
                </div>

            </form>

            <div>
                <hr></hr>
                <h2 className="mt-0">BUILDING DETAILS</h2>
                <hr></hr>
            </div>

            <table className="admin-table">
                <thead>
                    <tr><th colSpan={2} className="txt-right"><button className="p-1 mx-3 btn-success" onClick={handleAddClick}><FontAwesomeIcon icon={faPlus} /></button></th></tr>
                    <tr className="admin-table-header">
                        <th>Details</th>
                        <th style={{ width: "100px" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {currentBuilding?.details == undefined || currentBuilding?.details?.length == 0 ? <tr><td className="txt-center" colSpan={2}>No Data</td></tr> :
                        currentBuilding?.details.map(x =>
                            <tr key={x.id.toString()}>
                                <td className="txt-left">
                                    {x.typeId == 2 ?
                                        <img style={{ width: "300px" }}
                                            src={x.url || ""} /> : [3,4].includes(x.typeId) ?
                                            <label>{x.url}</label> : refactorText(x.text || "")}
                                </td>
                                <td>
                                    <button style={{ textAlign: "center" }} className="p-1 btn-success" onClick={handleEditClick(x)}><FontAwesomeIcon icon={faEdit} /></button>
                                    <button className="p-1 btn-danger" onClick={handleDeleteClick(x)}><FontAwesomeIcon icon={faTrash} /></button>
                                </td>
                            </tr>
                        )}

                </tbody>
            </table>

            <Modal
                isOpen={showModalEditBuildingDetail || false}
                onClose={handleCloseModalEditBuildingDetail}
                title={currentBuildingDetail ? "EDIT BUILDING DETAIL" : "ADD BUILDING DETAIL"}
            >
                <form onKeyDown={preventDefaultOnEnter}>
                    <div style={{ marginBottom: '1rem' }}>
                        <input
                            type="radio"
                            id="detail-type1"
                            name="detail-type"
                            checked={(currentBuildingDetail || { typeId: 1 }).typeId == 1}
                            onChange={changeDetailType}
                        />
                        <label htmlFor="detail-type1">Text</label>

                        <input
                            type="radio"
                            id="detail-type2"
                            name="detail-type"
                            checked={currentBuildingDetail?.typeId == 2}
                            onChange={changeDetailType}
                        />
                        <label htmlFor="detail-type2">Image</label>

                        <input
                            type="radio"
                            id="detail-type3"
                            name="detail-type"
                            checked={currentBuildingDetail?.typeId == 3}
                            onChange={changeDetailType}
                        />
                        <label htmlFor="detail-type3">Video</label>

                    </div>
                    <div className={(currentBuildingDetail || { typeId: 1 }).typeId == 1 ? "d-block" : "d-none"}>
                        <Editor className="input-details-text"
                            name="text" value={currentBuildingDetail?.text ?? ''}
                            onChange={updateBuildingDetailText} />
                    </div>
                    <div className={currentBuildingDetail?.typeId == 2 ? "d-block" : "d-none"}>
                        <input type="text" name="url" value={currentBuildingDetail?.url ?? ''}
                            className="input-details-text" onChange={updateBuildingDetail}></input>
                    </div>
                    <div className={currentBuildingDetail?.typeId == 3 ? "d-block" : "d-none"}>
                        <input type="text" name="url" value={currentBuildingDetail?.url ?? ''}
                            className="input-details-text" onChange={updateBuildingDetail}></input>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label htmlFor="viewOrder">View Order:</label>
                        <input
                            type="number"
                            id="viewOrder"
                            name="viewOrder"
                            defaultValue={currentBuildingDetail?.viewOrder || 0}
                            onChange={updateBuildingDetail}
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                            min={0}
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>
                            <input
                                name="isActive"
                                type="checkbox"
                                defaultChecked={currentBuildingDetail?.isActive || false}
                                onChange={updateBuildingDetail}
                                style={{ marginRight: '0.5rem' }}
                            />
                            Is Active
                        </label>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginBottom: '10px' }}>
                        <button type="button" className="btn-cancel" onClick={handleCloseModalEditBuildingDetail}>Cancel</button>
                        <button type="button" className="btn-save" onClick={handleSubmitBuildingDetails}>Save</button>
                    </div>
                </form>
            </Modal>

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

    async function getCategories() {
        try {
            const response = await fetch(`${API_BASE_URL}/categories/list`);
            if (response.ok) {
                const data = (await response.json() as BCategory[]).map(x => ({ value: x.id.toString(), label: x.name }));
                setCategoriesList(data);
            } else {
                toast.error('Failed to load categorires!');
            }
        } catch (error) {
            console.error('Error loading categories:', error);
            toast.error('Error loading categories!');
        }
    }

    async function getStatuses() {
        const response = await fetch(`${API_BASE_URL}/statuses/list`);
        if (response.ok) {
            const data = (await response.json() as BStatus[]).map(x => ({ value: x.id.toString(), label: x.name }));
            setStatusList(data);
        }
    }

    async function getBuilding(_id: string | undefined) {
        if (!_id) return;
        const response = await fetch(`${API_BASE_URL}/buildings/${_id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
            }
        });
        if (response.ok) {
            const data = await response.json();
            setCurrentBuilding(data);
        }
    }

};

export default BuildingEdit;