import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import { Button } from '../../components/button';
import { api } from '../../services/api';
import {
  Conteiner,
  LeftConteiner,
  RightConteiner,
  InputContainer,
  Title,
  Form,
  Link,
  PasswordBox,
  ShowPasswordButton,
  Input,
} from './styles';

export function Cadrastro() {
  const navigate = useNavigate();
  const schema = yup
    .object({
      name: yup.string().required('Cade o nome?'),
      email: yup.string().email('Formato Errado').required('Cade o email?'),
      password: yup.string().required('Cade a senha?').min(6, 'No minimo 6'),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref('passowrd')], 'devem ser iguais'),
    })
    .required();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const { status } = await api.post(
      '/users',
      {
        name: data.name,
        email: data.email,
        password: data.password,
      },
      {
        validateStatus: () => true,
      }
    );
    try {
      if (status === 200 || status === 201) {
        setTimeout(() => {
          navigate('/Login');
        }, 2000);

        toast.success('Conta ja criada');
      } else if (status === 400) {
        toast.error('Conta ja criada');
      } else {
        throw new Error();
      }
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error('Conta ja criada');
    }
  };

  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <Conteiner>
      <LeftConteiner></LeftConteiner>
      <RightConteiner>
        <Title>
          <h1>Olá Crie sua Conta no Burger</h1>
          <p>Insira Seu</p>
        </Title>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <input {...register('name')} placeholder="Name"></input>
            <p>{errors?.name?.message}</p>
          </InputContainer>
          <InputContainer>
            <input {...register('email')} placeholder="Email"></input>
            <p>{errors?.email?.message}</p>
          </InputContainer>
          <InputContainer>
            <PasswordBox>
              <Input
                {...register('password')}
                type={mostrarSenha ? 'text' : 'password'}
                placeholder="Senha"
              />

              <ShowPasswordButton
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
              >
                {mostrarSenha ? '🙉' : '🙈'}
              </ShowPasswordButton>
            </PasswordBox>
            <p>{errors?.password?.message}</p>
          </InputContainer>
          <InputContainer>
            <Button type="submit">Criar</Button>
            <p>
              <Link to="../Login">Já Tem uma Conta? please.</Link>
            </p>
          </InputContainer>
        </Form>
      </RightConteiner>
    </Conteiner>
  );
}
