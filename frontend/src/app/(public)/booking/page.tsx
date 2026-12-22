"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { create } from "@/lib/api/public/photo-sessions";
import { CreatePhotoSessionRequest } from "@/lib/types";

export default function BookingPage() {
  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const request: CreatePhotoSessionRequest = {
      fullName: String(formData.get("fullName")),
      phone: String(formData.get("phone")),
      city: String(formData.get("city")),
      school: String(formData.get("school")),
      class: String(formData.get("class")),
      comment: String(formData.get("comment") || "") || null,
    };

    console.log(request);
    await create(request);
  };

  return (
    <div className="flex flex-col items-center w-full h-full pt-8 px-8">
      <div className="w-full max-w-xl pt-4">
        <Card className="w-full h-fit">
          <CardHeader>
            <CardTitle>Запись на фотосессию</CardTitle>
            <CardDescription>
              Оставьте заявку, и наш менеджер свяжется с вами для согласования
              деталей.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="full_name">ФИО</FieldLabel>
                  <Input
                    required
                    id="full_name"
                    name="fullName"
                    placeholder="Иванов Иван Иванович"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Телефон</FieldLabel>
                  <Input
                    required
                    id="phone"
                    name="phone"
                    placeholder="+7 (913) 815-48-21"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="city">Город</FieldLabel>
                    <Input required id="city" name="city" placeholder="Город" />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="school">Школа</FieldLabel>
                    <Input
                      required
                      id="school"
                      name="school"
                      placeholder="МБОУ СОШ 22"
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="class">Класс</FieldLabel>
                  <Input required id="class" name="class" placeholder="5А" />
                </Field>

                <Field>
                  <FieldLabel htmlFor="comment">Комментарий</FieldLabel>
                  <Textarea
                    id="comment"
                    name="comment"
                    placeholder="Дополнительная информация или пожелания..."
                    rows={3}
                    className="resize-none"
                  />
                </Field>
              </FieldGroup>
              <Button
                className="w-full mt-4"
                type="submit"
                //   disabled={props.isLoading}
              >
                Записаться на фотосессию
                {/* {props.isLoading ? <Spinner /> : "Найти фотографии"} */}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
