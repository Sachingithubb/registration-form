import { useDispatch, useSelector } from "react-redux";
import { updateField } from "../../redux/FormSlice";

function EmploymentDetails() {
    const dispatch = useDispatch();

    const { form, errors } = useSelector(
        (state) => state.form
    );

    const change = (e) => {
        dispatch(
            updateField({
                name: e.target.name,
                value: e.target.value,
            })
        );
    };

    return (
        <div className="max-h-125 w-full overflow-y-auto px-2">
            <div className="mx-auto flex w-full max-w-xl flex-col gap-5">

                <h2 className="text-2xl font-semibold text-gray-800">
                    Employment Details
                </h2>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Employment Type
                    </label>

                    <select
                        name="employmentType"
                        value={form.employmentType}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="">
                            Select Employment Type
                        </option>

                        <option value="Full Time">
                            Full Time
                        </option>

                        <option value="Part Time">
                            Part Time
                        </option>

                        <option value="Contract">
                            Contract
                        </option>

                        <option value="Self Employed">
                            Self Employed
                        </option>
                    </select>

                    {errors.employmentType && (
                        <p className="text-sm text-red-600">
                            {errors.employmentType}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Company Name
                    </label>

                    <input
                        name="companyName"
                        placeholder="Company Name"
                        value={form.companyName}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.companyName && (
                        <p className="text-sm text-red-600">
                            {errors.companyName}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Designation
                    </label>

                    <input
                        name="designation"
                        placeholder="Designation"
                        value={form.designation}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.designation && (
                        <p className="text-sm text-red-600">
                            {errors.designation}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Salary
                    </label>

                    <input
                        name="salary"
                        placeholder="Salary"
                        value={form.salary}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.salary && (
                        <p className="text-sm text-red-600">
                            {errors.salary}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Start Date
                    </label>

                    <input
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.startDate && (
                        <p className="text-sm text-red-600">
                            {errors.startDate}
                        </p>
                    )}
                </div>

                {form.employmentType === "Contract" && (
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">
                            Contract End Date
                        </label>

                        <input
                            type="date"
                            name="contractEndDate"
                            value={form.contractEndDate}
                            onChange={change}
                            className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />

                        {errors.contractEndDate && (
                            <p className="text-sm text-red-600">
                                {errors.contractEndDate}
                            </p>
                        )}
                    </div>
                )}

                {form.employmentType === "Self Employed" && (
                    <>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-700">
                                Business Name
                            </label>

                            <input
                                name="businessName"
                                placeholder="Business Name"
                                value={form.businessName}
                                onChange={change}
                                className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            {errors.businessName && (
                                <p className="text-sm text-red-600">
                                    {errors.businessName}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-2 pb-4">
                            <label className="text-sm font-medium text-gray-700">
                                Business Registration Number
                            </label>

                            <input
                                name="businessRegistrationNumber"
                                placeholder="Business Registration Number"
                                value={
                                    form.businessRegistrationNumber
                                }
                                onChange={change}
                                className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            {errors.businessRegistrationNumber && (
                                <p className="text-sm text-red-600">
                                    {errors.businessRegistrationNumber}
                                </p>
                            )}
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}

export default EmploymentDetails;