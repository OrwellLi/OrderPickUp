import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SiVisa, SiMastercard } from "react-icons/si";

interface CheckoutFormProps {
  totalRub: number;
  selectedTime: string;
  onSubmit: (data: {
    name: string;
    phone: string;
    comment: string;
    paymentMethod: string;
  }) => void;
  t: (key: string) => string;
}

export default function CheckoutForm({
  totalRub,
  selectedTime,
  onSubmit,
  t,
}: CheckoutFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("sbp");
  const [showQR, setShowQR] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "sbp") {
      setShowQR(true);
    } else {
      onSubmit({ name, phone, comment, paymentMethod });
    }
  };

  if (showQR && paymentMethod === "sbp") {
    return (
      <Card className="p-6 space-y-4" data-testid="qr-payment">
        <div className="text-center space-y-4">
          <h3 className="font-semibold text-lg">{t("coffee.sbp")}</h3>
          <p className="text-sm text-muted-foreground">
            {t("coffee.qrInstruction") ?? "Отсканируйте QR-код в приложении вашего банка"}
          </p>

          <div className="flex justify-center p-4 bg-background">
            <QRCodeSVG
              value={`sbp://payment?sum=${totalRub}&order=${Date.now()}`}
              size={200}
              level="H"
            />
          </div>

          <div className="text-2xl font-bold text-primary">
            {totalRub.toLocaleString()}₽
          </div>

          <div className="space-y-2">
            <Button
              className="w-full"
              onClick={() => onSubmit({ name, phone, comment, paymentMethod })}
              data-testid="button-confirm-payment"
            >
              {t("coffee.confirmPayment") ?? "Подтвердить оплату"}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowQR(false)}
              data-testid="button-back-to-form"
            >
              {t("coffee.back") ?? "Назад"}
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid="checkout-form">
      <Card className="p-4 bg-muted/50">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t("coffee.pickup_time")}</span>
          <span className="font-medium">
            {selectedTime === "asap"
              ? t("coffee.asap") ?? "Как можно скорее (15-25 мин)"
              : selectedTime}
          </span>
        </div>
      </Card>

      <div className="space-y-3">
        <div>
          <Label htmlFor="name">{t("coffee.name") ?? "Имя *"}</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("coffee.name") ?? "Ваше имя"}
            required
            data-testid="input-name"
          />
        </div>

        <div>
          <Label htmlFor="phone">{t("coffee.phone") ?? "Телефон *"}</Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t("coffee.phonePlaceholder") ?? "+998 90 123 45 67"}
            required
            data-testid="input-phone"
          />
        </div>

        <div>
          <Label htmlFor="comment">{t("coffee.comment") ?? "Комментарий к заказу"}</Label>
          <Textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t("coffee.commentPlaceholder") ?? "Дополнительные пожелания"}
            rows={3}
            data-testid="input-comment"
          />
        </div>
      </div>

      <div>
        <Label className="mb-3 block">{t("coffee.payment")}</Label>
        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
          <Card className="p-4 hover-elevate cursor-pointer">
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="sbp" id="sbp" data-testid="radio-sbp" />
              <Label htmlFor="sbp" className="flex-1 cursor-pointer font-medium">
                {t("coffee.sbp")}
              </Label>
              <div className="flex gap-2">
                <SiVisa className="w-6 h-6" />
                <SiMastercard className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-4 hover-elevate cursor-pointer">
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="click" id="click" data-testid="radio-click" />
              <Label htmlFor="click" className="flex-1 cursor-pointer font-medium">
                {t("coffee.click")}
              </Label>
            </div>
          </Card>

          <Card className="p-4 hover-elevate cursor-pointer">
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="payme" id="payme" data-testid="radio-payme" />
              <Label htmlFor="payme" className="flex-1 cursor-pointer font-medium">
                {t("coffee.payme")}
              </Label>
            </div>
          </Card>

          <Card className="p-4 hover-elevate cursor-pointer">
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="cash" id="cash" data-testid="radio-cash" />
              <Label htmlFor="cash" className="flex-1 cursor-pointer font-medium">
                {t("coffee.cash")}
              </Label>
            </div>
          </Card>
        </RadioGroup>
      </div>

      <div className="pt-4 border-t">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold">{t("coffee.total") ?? "Итого:"}</span>
          <span className="text-2xl font-bold text-primary" data-testid="text-checkout-total">
            {totalRub.toLocaleString()}₽
          </span>
        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          data-testid="button-submit-order"
        >
          {t("coffee.checkout")}
        </Button>
      </div>
    </form>
  );
}
