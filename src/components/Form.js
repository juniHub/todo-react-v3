import React, { useState } from "react";
import { makeStyles } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import Box from "@material-ui/core/Box";

const useStyles = makeStyles((theme) => ({
  textField: {
    width: '100%',
    minWidth: '300px',
   
  },
}));


function Form ( props )
{
  const classes = useStyles();
  const [name, setName] = useState('');


  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }
    props.addTodo(name);
    setName("");
  }


  function handleChange(e) {
    setName(e.target.value);
  }

  return (
        
      <form onSubmit={handleSubmit}>
      <Grid container className="todo-input">
        <Grid item>
          <TextField
            className={classes.textField}
            label="What is your plan today?"
            variant="outlined"
            size="small"
            value={name}
            onChange={handleChange}
          />
        </Grid>
        <Grid item>
          <Box pl={1}>
            <Button
              type="submit"
              className="todo-add-btn"
              disabled={name.length === 0}
              variant="contained"
              color="primary"
            >
              Add
            </Button>
          </Box>
        </Grid>
        </Grid>
      </form>
  );
}

export default Form;
