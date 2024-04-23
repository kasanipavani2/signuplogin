# -*- coding: utf-8 -*-
"""
Created on Sat Nov  5 13:56:41 2022

@author: hp 15s 3517
"""

import numpy as np
a=np.array([1,2,3])
b=np.expand_dims(a,axis=0)
c=np.expand_dims(a,axis=1)
print('Original : ','\n','shape',a.shape,'\n',a)
print('Expand along columns :','\n','shape',b.shape,'\n',b)
print('Expand along rows :','\n','shape',c.shape,'\n',c)

