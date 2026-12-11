import React, { useEffect, useRef, useState } from "react";
import { makeStyles } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";

import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import Box from "@material-ui/core/Box";

import Checkbox from "@material-ui/core/Checkbox";
import IconButton from "@material-ui/core/IconButton";
import Card from '@material-ui/core/Card';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import Typography from '@material-ui/core/Typography';
import Tooltip from '@material-ui/core/Tooltip';

import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";

import { HuePicker } from "react-color";
import PaletteIcon from '@material-ui/icons/Palette';

const useStyles = makeStyles( ( theme ) => ( {
  
 
   textField: {
    width: '100%',
    minWidth: '300px',
   },

 
}));

function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

export default function Todo(props) {
  const [isEditing, setEditing] = useState(false);
  const [ newName, setNewName ] = useState( '' );
  const classes = useStyles();

  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  const wasEditing = usePrevious( isEditing );
  const labelUpdate = "Do you like to update " + props.name.slice( 0, 10 ) + "...?";
 

  const [ show, setShow ] = useState( false );
  
  const colorKey = `color-${props.id}`;
  const initialColor = () => window.localStorage.getItem(colorKey) || '#ffd803';
 
  const [color, setColor] = useState(initialColor);

  useEffect(() =>{

    window.localStorage.setItem(colorKey, color)
  }, [colorKey, color])
  



  function handleChange(e) {
    setNewName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!newName.trim()) {
      return;
    }
    props.updateTodo(props.id, newName);
    setNewName("");
    setEditing(false);
  }

  const editingTemplate = (
   
     
        <Grid container className="todo-input">
        <Grid item>
        <TextField
          id={props.id}
          className={classes.textField}
          label={labelUpdate}
          variant="outlined"
          size="small"
          value={newName}
          onChange={handleChange}
          ref={editFieldRef}
        />
       </Grid>
     
        <Grid item>
          <Box pl={ 1 }>
             <Button
              type="submit"
              className="todo-edit-btn"
              variant="contained"
              color="secondary"
              onClick={handleSubmit}

            >
            
          Save
         
            </Button> 

         <Button
         
          className="todo-edit-btn"
          variant="contained"
          color="primary"
          onClick={() => setEditing(false)}
        >
          Cancel
        
         </Button>
          
          </Box>
            </Grid>
           </Grid>
 
  );

  const viewTemplate = (
 
            
    <Card
      className="todo-card"

      style={{
  
        backgroundColor: color,
        
      }}
          
      key={ props.id }
        
    >
    <CardContent className="todo-content">
        <Typography className={ props.completed ? 'complete' : '' } gutterBottom>
           <h4>{ props.name } </h4> 
        </Typography>
    </CardContent>
      <CardActions
            
          style={ {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex',
            width: '300px',
            backgroundColor: "#fde24f" ,
            height: '50px',
    
        }}
   
          >
       
            <Tooltip title="showColor/unShowColor" placement="top">
                   <IconButton size="medium" style={{ color: 'purple' }}
                    onClick={() => setShow( !show )}
                    ><PaletteIcon /></IconButton>
            </Tooltip>
            
             <Tooltip title="completed/uncompleted" placement="top">
          
                  <Checkbox style={{ color: 'black' }}
                    checked={ props.completed }
                    onClick={() => props.toggleTaskCompleted(props.id)}
                   
              />
              </Tooltip>

             <Tooltip title="edit" placement="top">
                   <IconButton style={{color: 'teal'}}
                    onClick={() => setEditing(true)}
                    ref={editButtonRef}>
                  
                   <EditIcon />
                    
              </IconButton>
              
            </Tooltip>
            
             <Tooltip title="delete" placement="top">

                  <IconButton style={{color: 'red'}}
                    onClick={ () => props.removeTodo( props.id ) }>
                  <DeleteIcon />
                             
            </IconButton>
            
            </Tooltip>
                 
      

        </CardActions>
            
               
      <div className={show ? "colorPicker" : "hiddenElement"}>
      <HuePicker
       
        color={color}
        onChangeComplete={(color) => {
          setColor( color.hex );
          
        }}
      />
      </div>
      </Card>
     
 
        
  );


  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current.focus();
    }
    if (wasEditing && !isEditing) {
      editButtonRef.current.focus();
    }
  }, [wasEditing, isEditing]);


  return <li className="todo">{isEditing ? editingTemplate : viewTemplate}</li>;
}
