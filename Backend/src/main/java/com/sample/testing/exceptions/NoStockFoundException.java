package com.sample.testing.exceptions;

import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.ExceptionHandler;

//@Component
public class NoStockFoundException extends Exception{
    public NoStockFoundException (String msg){
super(msg);
    }
}
