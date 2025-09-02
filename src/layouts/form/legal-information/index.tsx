import { Button, Form, Input } from 'antd';

export const LegalInformationForm = () => {
  const [form] = Form.useForm();

  const handleSubmit = (v: unknown) => {
    console.log(v);
  };

  return (
    <>
      <div className="mb-12 mt-6">
        <h1 className="text-[21px] text-center">Legal Information</h1>
        <p className="text-[8px] text-center font-zzz_system text-nicole-pink">
          Legal Information
        </p>
      </div>

      <Form
        className="max-w-xl !mx-auto"
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark="optional">
        <Form.Item
          label="SIUP Number"
          name="contact_legal_siup_numberperson_email">
          <Input placeholder="e.g.: 510/07.01/03.2025/00123" />
        </Form.Item>
        <Form.Item label="NPWP Number" name="legal_npwp_number">
          <Input placeholder="e.g.: 12.345.678.9-012.000" />
        </Form.Item>

        <div className="flex items-center gap-4 justify-end">
          <Button className="max-w-32 w-full" htmlType="submit" type="default">
            Back
          </Button>
          <Button className="max-w-32 w-full" htmlType="submit" type="primary">
            Finish
          </Button>
        </div>
      </Form>
    </>
  );
};
