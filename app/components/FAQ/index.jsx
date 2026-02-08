"use client"
import { Disclosure } from '@headlessui/react'
import { ChevronUpIcon } from '@heroicons/react/20/solid'

const FAQ = () => {
    return (
        <div className='px-3'>
        <div id="faq-section" className='mx-auto max-w-7xl py-16 px-8 lg:px-8 bg-faqblue rounded-2xl my-8 faq-bg'>
            <h3 className='text-xl font-normal text-white text-center mb-6'>FAQ</h3>
            <h2 className='text-3xl lg:text-5xl font-semibold text-center text-white'>Frequently asked questions.</h2>
            <div className="w-full px-4 pt-16">
                <div className="mx-auto w-full max-w-7xl rounded-2xl bg-white py-6 px-6 mb-5">
                    <Disclosure>
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between rounded-lg px-2 text-left text-xl font-medium">
                                    <span>What AWS and web development services does BITS provide?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''
                                            } h-5 w-5 text-purple-500`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="px-4 pt-4 pb-2 text-base text-black font-normal opacity-50">
                                    BITS Boston Information Technology offers AWS cloud solutions, web development, cloud migration, DevOps automation, serverless applications, and cost optimization.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

                <div className="mx-auto w-full max-w-7xl rounded-2xl bg-white py-6 px-6 mb-5">
                    <Disclosure as="div" className="mt-2">
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between rounded-lg px-2 text-left text-xl font-medium">
                                    <span>How can BITS help reduce my AWS costs?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''
                                            } h-5 w-5 text-purple-500`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="px-4 pt-4 pb-2 text-base text-black font-normal opacity-50">
                                    We perform cost analysis, optimize resource usage, and implement best practices to ensure you only pay for what you need on AWS.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

                <div className="mx-auto w-full max-w-7xl rounded-2xl bg-white py-6 px-6">
                    <Disclosure as="div" className="mt-2">
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between rounded-lg px-2 text-left text-xl font-medium">
                                    <span>Do you provide AWS support for existing infrastructure?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''
                                            } h-5 w-5 text-purple-500`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="px-4 pt-4 pb-2 text-base text-black font-normal opacity-50">
                                     Yes! We support existing AWS setups by monitoring performance, ensuring security compliance, and providing troubleshooting and maintenance services.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

            </div>
        </div>
        </div>
    )
}

export default FAQ;
