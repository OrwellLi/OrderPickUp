import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface OwnerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OwnerLoginModal({ isOpen, onClose }: OwnerLoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // TODO: Implement actual login
      console.log("Login attempt:", email);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-96">
        <DialogHeader className="flex items-center justify-between">
          <DialogTitle>Вход владельца кофейни</DialogTitle>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            className="ml-auto"
            data-testid="button-close-login"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <div>
            <label className="text-sm font-medium block mb-2">Email</label>
            <Input
              type="email"
              placeholder="owner@coffee.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="input-email"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Пароль</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-testid="input-password"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
            data-testid="button-login"
          >
            {isLoading ? "Входим..." : "Войти"}
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Нет аккаунта?{" "}
          <button className="text-primary hover:underline" data-testid="link-register">
            Зарегистрируйтесь
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
