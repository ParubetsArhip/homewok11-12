import { FlexLayout } from "./ui/layouts/FlexLayout.tsx";
import { MyForm } from "./components/MyForm.tsx";

export default function App() {
    return (
        <FlexLayout>
            <div className="grid gap-6">
                <MyForm mode="register" />
                <MyForm mode="login" />
            </div>
        </FlexLayout>
    );
}
