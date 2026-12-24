import React, { useContext, useState } from 'react'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import Loading from '../Pages/Loading'

const EditModal = ({
    cancelUpdate,
    currentBrand,
    currentPrice,
    currentDescription,
    currenttitle
}) => {
    const [newName, setNewName] = useState(currenttitle)
    const [newDescription, setNewDescription] = useState(currentDescription)
    const [newPrice, setNewPrice] = useState(currentPrice)
    const [newBrand, setNewBrand] = useState(currentBrand)
    const [newImage, setNewImage] = useState(null)

    const { confirmUpdate, loading } = useContext(AdminUserProductsContext)

    if (loading) {
        return <Loading />
    }

    const updateProduct = () => {
        const data = new FormData()

        data.append("title", newName)
        data.append("description", newDescription)
        data.append("price", newPrice)
        data.append("brand", newBrand)

        if (newImage) {
            data.append("image", newImage)
        }

        confirmUpdate(data)
    }

    return (
        <div>
            {/* Modal open thakle background scroll off */}
            <style>{`
                html:has(#edit-product-modal),
                body:has(#edit-product-modal) {
                    overflow: hidden;
                    overscroll-behavior: none;
                }

                #edit-product-modal {
                    scrollbar-width: none;
                }

                #edit-product-modal::-webkit-scrollbar {
                    display: none;
                }
            `}</style>

            <div
                id="edit-product-modal"
                className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto overflow-x-hidden overscroll-contain p-3"
            >
                {/* Background overlay */}
                <div
                    aria-hidden="true"
                    className="fixed inset-0 bg-black/60"
                ></div>

                {/* Modal */}
                <div className="relative w-full max-w-lg my-auto py-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl">

                    <button
                        onClick={cancelUpdate}
                        type="button"
                        className="absolute top-3 right-3"
                    >
                        <svg
                            className="h-5 w-5 hover:rotate-180 transition-all ease-in-out duration-500 cursor-pointer text-gray-400"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414l-4.293-4.293a1 1 0 01-1.414 0l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            />
                        </svg>
                        <span className="sr-only">Close</span>
                    </button>

                    <div className="space-y-2 p-2">
                        <div className="p-2 space-y-2 text-center dark:text-white">
                            <h2
                                className="text-xl font-bold tracking-tight"
                                id="page-action.heading"
                            >
                                Edit This Product
                            </h2>

                            <p className="text-gray-500">
                                Are you sure you would like to update this?
                            </p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div
                            aria-hidden="true"
                            className="border-t border-gray-700"
                        />

                        <div className="px-5 sm:px-6 py-2">
                            <form noValidate="" className="space-y-4">

                                <div>
                                    <label className="mb-2 text-gray-400 text-lg">
                                        Name
                                        <span className="text-red-600 inline-block p-1 text-sm">*</span>
                                    </label>

                                    <input
                                        value={newName}
                                        onChange={(e) => setNewName(e.target.value)}
                                        id="Full Name"
                                        className="border p-3 shadow-md border-gray-700 placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
                                        type="text"
                                        placeholder="Enter New Product Name"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 text-gray-400 text-lg">
                                        Description
                                        <span className="text-red-600 inline-block p-1 text-sm">*</span>
                                    </label>

                                    <input
                                        value={newDescription}
                                        onChange={(e) => setNewDescription(e.target.value)}
                                        className="border p-3 border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
                                        type="text"
                                        placeholder="Enter New Description"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 text-gray-400 text-lg">
                                        Price
                                        <span className="text-red-600 inline-block p-1 text-sm">*</span>
                                    </label>

                                    <input
                                        value={newPrice}
                                        onChange={(e) => setNewPrice(e.target.value)}
                                        className="border p-3 border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
                                        type="Number"
                                        placeholder="Enter New Price"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 text-gray-400 text-lg">
                                        Brand
                                        <span className="text-red-600 inline-block p-1 text-sm">*</span>
                                    </label>

                                    <input
                                        value={newBrand}
                                        onChange={(e) => setNewBrand(e.target.value)}
                                        className="border p-3 border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
                                        type="text"
                                        placeholder="Enter New Brand"
                                    />
                                </div>

                                {/* Image Update */}
                                <div>
                                    <label className="mb-2 text-gray-400 text-lg">
                                        Product Image
                                    </label>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setNewImage(e.target.files[0])}
                                        className="border p-3 border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
                                    />
                                </div>

                            </form>
                        </div>

                        <div
                            aria-hidden="true"
                            className="border-b border-gray-700"
                        />

                        <div className="px-5 sm:px-6 py-2">
                            <div className="grid gap-2 grid-cols-2">

                                <button
                                    onClick={cancelUpdate}
                                    type="button"
                                    className="inline-flex items-center justify-center py-1 gap-1 font-medium rounded-lg border transition-colors outline-none min-h-[2.25rem] px-4 text-sm text-gray-800 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={updateProduct}
                                    type="button"
                                    className="inline-flex items-center justify-center py-1 gap-1 font-medium rounded-lg border transition-colors outline-none min-h-[2.25rem] px-4 text-sm text-white shadow border-transparent bg-[#4d1b80] hover:bg-[#7127BA] focus:bg-[#11071F]"
                                >
                                    <span className="flex items-center gap-1">
                                        <span>Update</span>
                                    </span>
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditModal