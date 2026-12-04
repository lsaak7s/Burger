import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom'; // ✅ CORRETO
import { toast } from 'react-toastify';
import * as yup from 'yup';

import { Button } from '../../components/button';
import { useUser } from '../../hooks/UserContext';
import { api } from '../../services/api';
import {
  Conteiner,
  LeftConteiner,
  RightConteiner,
  InputContainer,
  Title,
  Form,
  PasswordBox,
  ShowPasswordButton,
  Input,
  RouterLink,
} from './styles';

export function Login() {
  const navigate = useNavigate();
  const putUserData = useUser();
  const schema = yup
    .object({
      email: yup.string().email('Formato Errado').required('Cade o email?'),
      password: yup.string().required('Cade a senha?').min(6, 'No minimo 6'),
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
    try {
      // 1. Extrai o token diretamente da resposta do axios dentro do toast.promise
      const { data: userData } = await toast.promise(
        api.post('/Login', {
          email: data.email,
          password: data.password,
        }),
        {
          pending: 'Aguarde',
          success: {
            render() {
              setTimeout(() => {
                navigate('/Home');
              }, 2000);
              return 'Seja bem vindo';
            },
          },
          error: 'Deu ruim filho',
        }
      );
      putUserData(userData);
      // 2. Salva a variável 'token' que recebemos lá em cima no localStorage
      //localStorage.setItem('token', token);
    } catch (error) {
      console.error(error);
    }
  };

  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <Conteiner>
      <LeftConteiner></LeftConteiner>
      <RightConteiner>
        <Title>
          <h1>Olá entre na sua Conta do Burger</h1>
          <p>Insira Seu</p>
        </Title>
        <Form onSubmit={handleSubmit(onSubmit)}>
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
            <Button type="submit">Entrar</Button>
            <p>
              <RouterLink to="/Cadrastro">
                Ainda Não Tem uma Conta? please.{' '}
              </RouterLink>
            </p>
          </InputContainer>
        </Form>
      </RightConteiner>
    </Conteiner>
  );
}
