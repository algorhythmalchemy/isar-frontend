export const textField = {
  mt: 1,
  "& .MuiOutlinedInput-root": {
    height: "44px", // fixed height
    borderRadius: "10px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    paddingRight: "14px",
    "& input": {
      padding: "12px 14px", // center input text
    },
  },
  "& .MuiInputLabel-root": {
    top: "-4px", // adjust label position when shrunk
  },
  "& .MuiInputLabel-shrink": {
    transform: "translate(14px, -7px) scale(0.75)", // fix floating label position
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none", // optional: remove border
  },
  "& .MuiInputBase-root": {
    backgroundColor: "#fff", // optional: for visibility
  },
};

export const styeleTextDropdwon = {
  mt: 1,
  "& .MuiOutlinedInput-root": {
    height: "44px", // fixed height
    borderRadius: "10px",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
    paddingRight: "14px",
    "& input": {
      padding: "12px 14px", // center input text
    },
  },
  "& .MuiInputLabel-root": {
    top: "-4px", // adjust label position when shrunk
  },
  "& .MuiInputLabel-shrink": {
    transform: "translate(14px, -7px) scale(0.75)", // fix floating label position
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none", // optional: remove border
  },
  "& .MuiInputBase-root": {
    backgroundColor: "#fff", // optional: for visibility
  },
  "& .MuiSelect-icon": {
    color: "black", // sets dropdown arrow color
  },
};

export const buttonStyle = {
  // backgroundColor: (theme) => theme.palette.primary.dark,
  mt: 4,
  px: 4,
  py: 1.2,
  borderRadius: "10px",
  textTransform: "none", // optional: keeps text as-is
};

export const textAreaStyle = {
  mt: 2,
  mb: 2,
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    paddingRight: "14px",
    "& input": {
      padding: "12px 14px", // center input text
    },
  },
  "& .MuiInputLabel-root": {
    top: "-4px", // adjust label position when shrunk
  },
  "& .MuiInputLabel-shrink": {
    transform: "translate(14px, -7px) scale(0.75)", // fix floating label position
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none", // optional: remove border
  },
  "& .MuiInputBase-root": {
    backgroundColor: "#fff", // optional: for visibility
  },
};

export const clarificationMessageStyle = {
  mt: 1,
  mb: 1,
  color: "#162F6A",
  "font-weight": "500",
};
