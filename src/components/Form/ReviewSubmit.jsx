import { useSelector } from "react-redux";

function ReviewSubmit() {
    const form = useSelector(
        (state) => state.form.form
    );

    return (
        <div className="max-h-125 w-full overflow-y-auto px-2">
            <div className="mx-auto flex w-full max-w-xl flex-col gap-6 pb-4">

                <h2 className="text-2xl font-semibold text-gray-800">
                    Review & Submit
                </h2>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
                    <h3 className="mb-4 text-lg font-semibold text-gray-800">
                        Personal Details
                    </h3>

                    <div className="space-y-2 text-sm text-gray-700">
                        <p>
                            <span className="font-medium">
                                First Name:
                            </span>{" "}
                            {form.firstName}
                        </p>

                        <p>
                            <span className="font-medium">
                                Last Name:
                            </span>{" "}
                            {form.lastName}
                        </p>

                        <p>
                            <span className="font-medium">
                                Email:
                            </span>{" "}
                            {form.email}
                        </p>

                        <p>
                            <span className="font-medium">
                                Phone:
                            </span>{" "}
                            {form.phone}
                        </p>

                        <p>
                            <span className="font-medium">
                                Date of Birth:
                            </span>{" "}
                            {form.dob}
                        </p>
                    </div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
                    <h3 className="mb-4 text-lg font-semibold text-gray-800">
                        Address
                    </h3>

                    <div className="space-y-2 text-sm text-gray-700">
                        <p>
                            <span className="font-medium">
                                Country:
                            </span>{" "}
                            {form.country}
                        </p>

                        <p>
                            <span className="font-medium">
                                State:
                            </span>{" "}
                            {form.state}
                        </p>

                        <p>
                            <span className="font-medium">
                                City:
                            </span>{" "}
                            {form.city}
                        </p>

                        <p>
                            <span className="font-medium">
                                Postcode:
                            </span>{" "}
                            {form.postcode}
                        </p>

                        <p>
                            <span className="font-medium">
                                Address:
                            </span>{" "}
                            {form.address1}
                        </p>

                        {form.address2 && (
                            <p>
                                <span className="font-medium">
                                    Address Line 2:
                                </span>{" "}
                                {form.address2}
                            </p>
                        )}
                    </div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
                    <h3 className="mb-4 text-lg font-semibold text-gray-800">
                        Employment
                    </h3>

                    <div className="space-y-2 text-sm text-gray-700">
                        <p>
                            <span className="font-medium">
                                Type:
                            </span>{" "}
                            {form.employmentType}
                        </p>

                        <p>
                            <span className="font-medium">
                                Company:
                            </span>{" "}
                            {form.companyName}
                        </p>

                        <p>
                            <span className="font-medium">
                                Designation:
                            </span>{" "}
                            {form.designation}
                        </p>

                        <p>
                            <span className="font-medium">
                                Salary:
                            </span>{" "}
                            {form.salary}
                        </p>

                        <p>
                            <span className="font-medium">
                                Start Date:
                            </span>{" "}
                            {form.startDate}
                        </p>

                        {form.employmentType === "Contract" && (
                            <p>
                                <span className="font-medium">
                                    Contract End Date:
                                </span>{" "}
                                {form.contractEndDate}
                            </p>
                        )}

                        {form.employmentType === "Self Employed" && (
                            <>
                                <p>
                                    <span className="font-medium">
                                        Business Name:
                                    </span>{" "}
                                    {form.businessName}
                                </p>

                                <p>
                                    <span className="font-medium">
                                        Registration Number:
                                    </span>{" "}
                                    {form.businessRegistrationNumber}
                                </p>
                            </>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default ReviewSubmit;