import { ArrowLeft } from "lucide-react";

const CreateRoomHeader = () => {
  return (
    <div className="flex items-center gap-4 mb-10">
      <button
        // onClick={onBack}
        className="p-2 rounded-xl transition-all hover:opacity-80 cursor-pointer"
        style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
      >
        <ArrowLeft size={18} />
      </button>
      <div>
        <h1
          className="text-2xl font-extrabold text-white"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          Create a Room
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          Set up your listening space in seconds
        </p>
      </div>
    </div>
  );
};

export default CreateRoomHeader;
