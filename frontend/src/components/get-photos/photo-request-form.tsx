"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { PhotoSearchRequest } from "@/lib/types";
import { Spinner } from "../ui/spinner";

interface PhotoRequestFormProps {
  onSearch: (request: PhotoSearchRequest) => void;
  isLoading: boolean;
}

export default function PhotoRequestForm(props: PhotoRequestFormProps) {
  const [state, setState] = useState<PhotoSearchRequest>({
    method: "code",
    code: "",
    city: "",
    school: "",
    lastName: "",
    firstName: "",
    className: "",
  });

  const onSubmit = () => {
    props.onSearch(state);
  };

  return (
    <Card className="w-full h-fit">
      <CardHeader>
        <CardTitle>Получить фотографии</CardTitle>
        <CardDescription>
          Укажите данные для поиска ваших фотографий
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs
          defaultValue="code"
          className="w-full"
          onValueChange={(value) =>
            setState((prevState) => ({
              ...prevState,
              method: value as "code" | "without",
            }))
          }
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="code">Есть код</TabsTrigger>
            <TabsTrigger value="without">Нет кода</TabsTrigger>
          </TabsList>

          <TabsContent value="code">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="code">Код</FieldLabel>
                <Input
                  id="code"
                  required
                  placeholder="#53243"
                  onChange={(event) =>
                    setState((prevState) => ({
                      ...prevState,
                      code: event.target.value,
                    }))
                  }
                />
              </Field>
            </FieldGroup>
          </TabsContent>

          <TabsContent value="without">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="city">Город</FieldLabel>
                <Input
                  id="city"
                  required
                  placeholder="Москва"
                  onChange={(event) =>
                    setState((prevState) => ({
                      ...prevState,
                      city: event.target.value,
                    }))
                  }
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="school">Школа</FieldLabel>
                <Input
                  id="school"
                  required
                  placeholder="МБОУ СОШ 22"
                  onChange={(event) =>
                    setState((prevState) => ({
                      ...prevState,
                      school: event.target.value,
                    }))
                  }
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="lastName">Фамилия</FieldLabel>
                  <Input
                    id="lastName"
                    required
                    placeholder="Иванов"
                    onChange={(event) =>
                      setState((prevState) => ({
                        ...prevState,
                        lastName: event.target.value,
                      }))
                    }
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="firstName">Имя</FieldLabel>
                  <Input
                    id="firstName"
                    required
                    placeholder="Иван"
                    onChange={(event) =>
                      setState((prevState) => ({
                        ...prevState,
                        name: event.target.value,
                      }))
                    }
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="class">Класс</FieldLabel>
                <Input
                  id="class"
                  required
                  placeholder="5А"
                  onChange={(event) =>
                    setState((prevState) => ({
                      ...prevState,
                      class: event.target.value,
                    }))
                  }
                />
              </Field>
            </FieldGroup>
          </TabsContent>
        </Tabs>

        <Button
          className="w-full mt-4"
          onClick={onSubmit}
          disabled={props.isLoading}
        >
          {props.isLoading ? <Spinner /> : "Найти фотографии"}
        </Button>
      </CardContent>
    </Card>
  );
}
