import { useDispatch, useSelector } from "react-redux";
import { updateField } from "../../redux/FormSlice";

function PersonalDetails() {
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
                    Personal Details
                </h2>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        First Name
                    </label>

                    <input
                        name="firstName"
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.firstName && (
                        <p className="text-sm text-red-600">
                            {errors.firstName}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Last Name
                    </label>

                    <input
                        name="lastName"
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.lastName && (
                        <p className="text-sm text-red-600">
                            {errors.lastName}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.email && (
                        <p className="text-sm text-red-600">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Confirm Email
                    </label>

                    <input
                        type="email"
                        name="confirmEmail"
                        placeholder="Confirm Email"
                        value={form.confirmEmail}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.confirmEmail && (
                        <p className="text-sm text-red-600">
                            {errors.confirmEmail}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Phone Number
                    </label>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.phone && (
                        <p className="text-sm text-red-600">
                            {errors.phone}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2 pb-4">
                    <label className="text-sm font-medium text-gray-700">
                        Date of Birth
                    </label>

                    <input
                        type="date"
                        name="dob"
                        value={form.dob}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.dob && (
                        <p className="text-sm text-red-600">
                            {errors.dob}
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}

export default PersonalDetails;