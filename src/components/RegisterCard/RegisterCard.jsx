import React from "react";
import { Box, useTheme, TextField, Button, Typography } from "@mui/material";
import { Select, FormControl, InputLabel, MenuItem } from "@mui/material";
import { Checkbox, FormGroup, FormControlLabel } from "@mui/material";
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useNavigate } from 'react-router-dom';
import ServiceTerms from '../ServiceTerms/ServiceTerms.jsx';

/*
Falta:
- Mudar texto termos
- Tirar scroll do modal de termos
- Tirar texto "role até o final"
*/

export default function RegisterCard({ setCartItems }) {
    const theme = useTheme();
    const navigate = useNavigate();
    const anos = Array.from({ length: 2027 }, (_, i) => i); //anotar Array.from
    const [age, setAge] = React.useState('');
    const handleChange = (event) => setAge(event.target.value);

    const [accepted, setAccepted] = React.useState(false);
    const [modalOpen, setModalOpen] = React.useState(false);

    const handleCheckboxChange = (event) => {
        if (!accepted) {
            setModalOpen(true);
        } else {
            setAccepted(false);
        }
    };

    return (
        <Box sx={{ //Box que engloba todo o conteúdo
            gridColumn: { xs: 'span 12', md: 'span 4' },
            alignSelf: 'start',
            display: 'flex',
            flexDirection: 'column',
            padding: '32px',
            gap: '16px',
            background: theme.palette.background.paper,
            borderRadius: '4px',
            boxShadow: '0px 2px 2px rgba(0,0,0,0.1)',

        }
        }>
            {/*Título e texto*/}
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
            }}>
                <Typography
                    variant="h2"
                    sx={{
                        fontSize: '24px',
                        fontWeight: 700,
                        lineHeight: '32px',
                        color: theme.palette.text.primary,
                        fontFamily: 'Roboto'
                    }}
                >
                    Crie sua conta
                </Typography>

                <Typography
                    sx={{
                        fontSize: '14px',
                        color: theme.palette.text.secondary,
                        lineHeight: '20px',
                        fontFamily: 'Roboto'
                    }}
                >
                    Entre na nossa comunidade e explore nossos produtos ainda hoje!
                </Typography>
            </Box>

            {/*Campos*/}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <TextField
                    id='outlined-basic'
                    label='Nome'
                    variant='outlined'
                />

                <TextField
                    id='outlined-basic'
                    label='Contato'
                    variant='outlined'
                />

                <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Nascimento</InputLabel>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={age}
                        label="Age"
                        onChange={handleChange}
                        MenuProps={{ //Retira scrollbar
                            PaperProps: {
                                sx: {
                                    scrollbarWidth: 'none', // Firefox
                                    '&::-webkit-scrollbar': {
                                        display: 'none', // Chrome, Edge, Safari
                                    },
                                },
                            },
                        }}
                    >
                        {anos.map((ano) => ( //anotar map
                            <MenuItem key={ano} value={ano}>{ano}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
                    <TextField
                        id='outlined-basic'
                        label='Senha'
                        variant='outlined'
                    />
                    <TextField
                        id='outlined-basic'
                        label='Confirmar'
                        variant='outlined'
                    />
                </Box>

                {/*Checkbox*/}
                <FormGroup>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={accepted}
                                onChange={handleCheckboxChange}
                            />
                        }
                        label="Aceitar nossos termos de serviço"
                        sx={{
                            gap: '8px',
                            display: 'flex',
                            flexDirection: 'row',
                            position: 'relative',
                            left: '8px'
                        }}
                    />
                </FormGroup>

                {/*Botão*/}
                <Button
                    onClick={() => {
                        navigate('/')
                        setCartItems([])
                    }}
                    disabled={!accepted}
                    variant="text"
                    color="primary"
                    fullWidth
                    sx={{
                        fontSize: '14px',
                        letterSpacing: '0px',
                        fontWeight: 500,
                        color: theme.palette.text.secondary,
                        lineHeight: '16px',
                        padding: '8px 0px',
                        textTransform: 'none',
                        borderRadius: '0px',
                        justifyContent: 'flex-start',
                        gap: '4px',
                        '&:hover': {
                            textDecoration: 'underline',
                            background: 'transparent',
                        },
                        '&.Mui-disabled': {
                            color: theme.palette.text.secondary,
                            //opacity: 0.5,
                            //cursor: 'not-allowed',
                            cursor: 'pointer',
                            pointerEvents: 'auto',
                        }
                    }}
                >
                    Entrar
                    <ArrowForwardRoundedIcon sx={{ width: '16px' }} />
                </Button>
            </Box>

            {/* Service Terms Modal */}
            <ServiceTerms
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onAccept={() => {
                    setAccepted(true);
                    setModalOpen(false);
                }}
            />
        </Box >
    );
}