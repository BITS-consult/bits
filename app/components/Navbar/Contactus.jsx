"use client"
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import Link from 'next/link';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';


const Contactusform = ({ modalIsOpen, setModalIsOpen }) => {
    const [loader, setLoader] = useState(false);

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            message: ''
        },
        validationSchema: Yup.object({
            name: Yup.string().required('Name is required'),
            email: Yup.string().email('Invalid email address').required('Email is required'),
            message: Yup.string().required('Message is required')
        }),
        onSubmit: async (values) => {
            try {
                setLoader(true)
                const response = await fetch('/api/send-email', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(values),
                });
                if (response.ok) {
                    setLoader(false)
                    toast.success('Email sent successfully!');
                    formik.resetForm();
                    setModalIsOpen(false);
                } else {
                    setLoader(false)
                    const error = await response.json();
                    toast.error(`Failed to send email: ${error.message}`);
                }
            } catch (error) {
                setLoader(false)
                console.error('Error:', error);
                toast.error('An error occurred. Please try again later.');
            }
        }
    });

    const isDisabled = Object.values(formik.values).some((value) => value === '');

    const closeModal = () => {
        setModalIsOpen(false);
    };

    return (
        <>
            <Transition appear show={modalIsOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={closeModal}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black bg-opacity-25" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">

                                    <div className="py-8 lg:py-8 px-4 mx-auto max-w-screen-md">
                                        <div className="flex flex-shrink-0 items-center justify-center">
                                            <Link href="/" className='text-2xl sm:text-4xl font-semibold text-black'>
                                                BITS
                                            </Link>
                                        </div>
                                        <p className="mb-8 lg:mb-16 mt-8 font-light text-center text-gray-500 dark:text-gray-400 sm:text-xl">Contact us now? Want to send us a feedback?</p>
                                        <form action="#" className="space-y-8" onSubmit={formik.handleSubmit}>
                                            <div>
                                                <label htmlFor="text" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">Your Name</label>
                                                <input
                                                    id="text"
                                                    name="name"
                                                    value={formik.values.name}
                                                    onChange={formik.handleChange}
                                                    type="text"
                                                    autoComplete="current-password"
                                                    required
                                                    className="relative block w-full appearance-none  rounded-md border border-linegrey px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                                    placeholder="Name..."
                                                />
                                                {formik.touched.name && formik.errors.name ? <div style={{background:'red'}} className="px-3 py-1 text-sm text-white mt-1.5 rounded-md">{formik.errors.name}</div> : null}
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">Your email</label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    value={formik.values.email}
                                                    onChange={formik.handleChange}
                                                    type="email"
                                                    autoComplete="current-password"
                                                    required
                                                    className="relative block w-full appearance-none  rounded-md border border-linegrey px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                                    placeholder="xyz@email.com"
                                                />
                                                {formik.touched.email && formik.errors.email ? <div style={{background:'red'}} className="px-3 py-1 text-sm text-white mt-1.5 rounded-md">{formik.errors.email}</div> : null}
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-400">Your message</label>
                                                <textarea
                                                    id="message"
                                                    name="message"
                                                    value={formik.values.message}
                                                    onChange={formik.handleChange}
                                                    className="relative block w-full appearance-none  rounded-md border border-linegrey px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm" placeholder="Leave a comment..."
                                                ></textarea>
                                                {formik.touched.message && formik.errors.message ? <div style={{background:'red'}} className="px-3 py-1 text-sm text-white mt-1.5 rounded-md">{formik.errors.message}</div> : null}
                                            </div>
                                            
                                            <button type="submit" disabled={isDisabled} className="flex items-center justify-center relative py-3 px-5 text-sm disabled:opacity-50 font-medium w-full text-center text-white rounded-lg bg-blue focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
                                                {loader && (
                                                    <div className='relative'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" width="30" height="30" style={{ shapeRendering:'auto', display:'block', background:'transparent', marginRight:'5px', position:'absolute', top:'-15px', left:'-36px' }} >
                                                            <circle cx="50" cy="50" r="35" strokeWidth="8" stroke="#fff" strokeDasharray="164.93361431346415 56.97787143782138" fill="none" strokeLinecap="round">
                                                                <animateTransform attributeName="transform" type="rotate" repeatCount="indefinite" dur="1s" values="0 50 50;360 50 50"></animateTransform>
                                                            </circle>
                                                        </svg>
                                                    </div>
                                                )}
                                                Send message
                                            </button>

                                        </form>

                                    </div>

                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}

export default Contactusform;
