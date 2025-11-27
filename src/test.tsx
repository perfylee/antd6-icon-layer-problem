import { App, Button } from "antd";

export default () => {
  const { message } = App.useApp();
  return (
    <div className="p-10">
      <Button
        onClick={() => {
          message.success("success");
        }}
      >
        Success
      </Button>

    </div>
  );
};
