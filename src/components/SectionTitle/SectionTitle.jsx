
const SectionTitle = ({heading,subHeading}) => {
    return (
        <div className="mx-auto md:w-4/12 text-center my-6">
            <p className="font-bold text-yellow-500 pb-2">---{subHeading}---</p>
            <h2 className="text-3xl font-bold uppercase text-green-500  border-y-4 py-4">{heading}</h2>
        </div>
    );
};

export default SectionTitle;