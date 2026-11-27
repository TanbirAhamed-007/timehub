import React, { useContext, useState } from 'react'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import Loading from '../Pages/Loading'

const EditModal = ({ cancelUpdate, currentBrand, currentPrice, currentDescription, currenttitle }) => {
    const [newName, setNewName] = useState(currenttitle)
    const [newDescription, setNewDescription] = useState(currentDescription)
    const [newPrice, setNewPrice] = useState(currentPrice)
    const [newBrand, setNewBrand] = useState(currentBrand)

    const { confirmUpdate, loading } = useContext(AdminUserProductsContext)

    if (loading) {
        return <Loading />
    }

    const updateProduct = () => {
        const data = {
            title: newName,
            description: newDescription,
            price: newPrice,
            brand: newBrand
        }
        confirmUpdate(data)

    }



    return (
        <div>
            <div className="fixed inset-0 z-40 min-h-full overflow-y-auto overflow-x-hidden transition flex items-center">
                <div
                    aria-hidden="true"
                    className="fixed inset-0 w-full h-full bg-black/50 cursor-pointer"
                ></div>
                <div className="relative w-full cursor-pointer pointer-events-none transition my-auto p-4">
                    <div className="w-full py-2 bg-white cursor-default pointer-events-auto dark:bg-gray-800 relative rounded-xl mx-auto max-w-sm">
                        <button
                            onClick={cancelUpdate}
                            type="button"
                            className="absolute top-2 right-2 rtl:right-auto rtl:left-2"
                        >
                            <svg
                                className="h-4 w-4 hover:rotate-180 transition-all ease-in-out duration-500 cursor-pointer text-gray-400"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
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
                            <div aria-hidden="true" className="border-t border-gray-700 px-2" />
                            <div className="grid grid-cols-1 place-items-center px-4 py-2">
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
                                            className="border p-3 shadow-md  border-gray-700 placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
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
                                            className="border p-3  border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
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
                                            className="border p-3  border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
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
                                            className="border p-3  border-gray-700 shadow-md placeholder:text-base focus:outline-none ease-in-out duration-300 rounded-lg w-full"
                                            type="text"
                                            placeholder="Enter New Brand"
                                        />
                                    </div>
                                </form>
                            </div>
                            <div aria-hidden="true" className="border-b border-gray-700 px-2" />
                            <div className="px-6 py-2">
                                <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
                                    <button
                                        onClick={cancelUpdate}
                                        type="button"
                                        className="inline-flex items-center justify-center py-1 gap-1 font-medium rounded-lg border transition-colors outline-none focus:ring-offset-2 focus:ring-2 focus:ring-inset dark:focus:ring-offset-0 min-h-[2.25rem] px-4 text-sm text-gray-800 bg-white border-gray-300 hover:bg-gray-50 focus:ring-primary-600 focus:text-primary-600 focus:bg-primary-50 focus:border-primary-600 dark:bg-gray-800 dark:hover:bg-gray-700 dark:border-gray-600 dark:hover:border-gray-500 dark:text-gray-200 dark:focus:text-primary-400 dark:focus:border-primary-400 dark:focus:bg-gray-800"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={updateProduct}
                                        type="submit"
                                        className="inline-flex items-center justify-center py-1 gap-1 font-medium rounded-lg border transition-colors outline-none focus:ring-offset-2 focus:ring-2 focus:ring-inset dark:focus:ring-offset-0 min-h-[2.25rem] px-4 text-sm text-white shadow focus:ring-white border-transparent bg-[#4d1b80] hover:bg-[#7127BA] focus:bg-[#11071F] focus:ring-offset-[#11071F]"
                                    >
                                        <span className="flex items-center gap-1">
                                            <span className="">Update</span>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default EditModal
