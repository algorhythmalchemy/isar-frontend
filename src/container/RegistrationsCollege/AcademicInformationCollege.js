import { useTheme } from '@emotion/react';
import Box from '@mui/material/Box';
import React, { useEffect, useState } from 'react';
import FeildShower from '../IRBARegistrations/FeildShower';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import HelpTooltip from '../IRBARegistrations/HelpToolTip';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import SelectDropdown from '@/components/SelectDropdown';
import MuiFileUploadComponent from '@/components/FileUpload/MuiFileUploadComponent';
import { styeleTextDropdwon, textField } from '../IRBARegistrations/TextFieldStyle';
import AddIcon from '@mui/icons-material/Add';
import { maxYear, minYear } from './validationSchemas';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import MonthYearPicker from './MonthYearPicker';
import DeleteIcon from '@mui/icons-material/Delete';
import FormHelperText from '@mui/material/FormHelperText';
import {
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCollegeByDisciplines,
  getsraRecognizationFirstDropdown,
  getsraRecognizationLevels,
  getStatusOfAllitation,
  getUniversityByStateId,
} from '@/lib/axiosApiServices';

export default function AcademicInformationCollege({
  formik,
  handleUpload,
  handleUploadSuccess,
  handleFileSelect,
  sateOp,
  handleFileClear,
  requireSpan,
}) {
  const { values, errors, touched, handleChange, handleBlur, setFieldValue } = formik;
  const theme = useTheme();
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [levelOption, setLevelOption] = useState([]);
  const [degreeOption, setDegreOption] = useState([]);
  const [sraLevelOption, setSraLevelOption] = useState([]);
  const [collegeByDisciplines, setCollegeByDisciplines] = useState([]);
  const [statusOfAffilation, setStatusOfAffilation] = useState([]);
  const [universitynameOption, setUniversityOption] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const LevelOptionsMap = {
    degree: degreeOption,
    SRARecognition: sraLevelOption,
  };

  const requiredFields = [
    'typeOfCollege',
    'typeOfCollegeFile',
    'isSRA',
    'sraRecongnization',
    'isSRAFile',
    'specTypeOfCollege',
    'uploadUGC',
    'country',
    'state',
    'address',
    'section2f',
    'section2fFile',
    'section12B',
    'section12BFile',
    'programmelevel',
    'specialization',
    'department',
    'universityAffiliated',
    'SRARecognition',
    'StatusOfAffilation',
  ];
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) => count + (values[field] !== null && values[field] !== '' ? 1 : 0),
    0,
  );
  const ugcSections = [
    {
      label: 'Section 2(f) of the UGC Act',
      name: 'section2f',
      showFileAndDate: true,
    },
    {
      label: 'Section 12B of the UGC Act',
      name: 'section12B',
      showFileAndDate: true,
    },
  ];
  const disciplineFields = [
    { label: 'Degree', name: 'degree' },
    { label: 'Specialization', name: 'specialization' },
    { label: 'Department', name: 'department' },
    { label: 'University affiliated to', name: 'universityAffiliated' },
    { label: 'SRA Recognition', name: 'SRARecognition' },
    { label: 'Status Of Affiliation', name: 'StatusOfAffilation' },
  ];

  const handleProgrammeChange = async (index, field, value) => {
    const updated = [...formik.values.programmes];

    // For level selection - update selectedLevels state
    if (field === 'level') {
      const oldValue = updated[index][field]; // previous level
      updated[index][field] = value;

      // Manage selectedLevels
      setSelectedLevels((prev) => {
        const filtered = prev.filter((v) => v !== oldValue); // remove old
        return [...filtered, value]; // add new
      });

      try {
        const [degreeRes, sraRes] = await Promise.all([
          getAcdamicDegree(value),
          getsraRecognizationLevels(), // 👈 your SRA-recognition API
        ]);

        updated[index].degreeOptions =
          degreeRes?.data?.map((deg) => ({
            label: deg.programName,
            value: deg.programId,
          })) || [];

        updated[index].SRARecognitionOptions =
          sraRes?.data?.map((sra) => ({
            label: sra.sraName,
            value: sra.sraId,
          })) || [];
      } catch (err) {
        console.error(`Error fetching level-based dropdowns for ${value}`, err);
        updated[index].degreeOptions = [];
        updated[index].SRARecognitionOptions = [];
      }
    } else {
      updated[index][field] = value;
    }

    // Retain your original discipline expansion logic
    if (field === 'numberOfProgrammes' && /^\d+$/.test(value)) {
      const num = parseInt(value, 10);
      const currentDisciplines = updated[index].disciplines || [];
      const newDisciplines = [...currentDisciplines];

      if (currentDisciplines.length < num) {
        for (let i = currentDisciplines.length; i < num; i++) {
          newDisciplines.push({
            degree: '',
            department: '',
            specialization: '',
            SRARecognition: '',
          });
        }
      } else {
        newDisciplines.length = num;
      }

      updated[index].disciplines = newDisciplines;
    }

    formik.setFieldValue('programmes', updated);
  };

  const handleDisciplineChange = (programmeIndex, disciplineIndex, field, value) => {
    const updated = [...formik.values.programmes];
    updated[programmeIndex].disciplines[disciplineIndex][field] = value;
    formik.setFieldValue('programmes', updated);
  };

  const handleAddProgramme = () => {
    const updated = [...formik.values.programmes];
    updated.push({ level: '', numberOfProgrammes: '', disciplines: [] });
    formik.setFieldValue('programmes', updated);
  };

  const handleRemoveProgramme = (index) => {
    const updated = [...formik.values.programmes];
    updated.splice(index, 1);
    formik.setFieldValue('programmes', updated);
  };

  const fetchDropdowns = async () => {
    return Promise.all([
      getsraRecognizationFirstDropdown(),
      getacadamicProgrammeLevel(),
      getCollegeByDisciplines(),
      getStatusOfAllitation(),
    ]);
  };
  useEffect(() => {
    setDropdownLoading(true);

    fetchDropdowns()
      .then(([sraFirstOptionRes, levelOptionRes, collegeBydiscRes, statusOfAlliation]) => {
        if (sraFirstOptionRes && sraFirstOptionRes?.data?.length > 0) {
          const newSrsData = sraFirstOptionRes?.data?.map((ele, idx) => {
            return {
              label: ele?.sraName,
              value: ele?.sraId,
            };
          });
          setSraFirstOption(newSrsData);
        }
        if (levelOptionRes && levelOptionRes?.data?.length > 0) {
          const newlvlData = levelOptionRes?.data?.map((ele, idx) => {
            return {
              label: ele?.levelName,
              value: ele?.levelId,
            };
          });
          setLevelOption(newlvlData);
        }
        if (collegeBydiscRes && collegeBydiscRes?.data?.length > 0) {
          console.log('collegeBydiscRes', collegeBydiscRes);
          const newCollegeBydiscRes = collegeBydiscRes?.data?.map((ele, idx) => {
            return {
              label: ele?.disciplineName,
              value: ele?.disciplineId,
            };
          });

          setCollegeByDisciplines(newCollegeBydiscRes);
        }
        if (statusOfAlliation && statusOfAlliation?.data?.length > 0) {
          const newStatusOfAlliationRes = statusOfAlliation?.data?.map((ele, idx) => {
            return {
              label: ele?.affiliationStatusName,
              value: ele?.affiliationStatusId,
            };
          });
          console.log('newStatusOfAlliationRes', newStatusOfAlliationRes);
          setStatusOfAffilation(newStatusOfAlliationRes);
        }
      })
      .catch((error) => {
        console.error('Error fetching university dropdowns:', error);
      })
      .finally(() => {
        setDropdownLoading(false);
      });
  }, []);

  const handleAddAffiliation = () => {
    const newAffiliation = { state: '', university: '', file: '' };

    const currentList = Array.isArray(values.affiliations) ? values.affiliations : [];

    setFieldValue('affiliations', [...currentList, newAffiliation]);
  };

  const handleRemoveAffiliation = (index) => {
    const updated = values.affiliations.filter((_, i) => i !== index);
    setFieldValue('affiliations', updated);
  };

  const getUniversityOptions = (stateId) => {
    getUniversityByStateId(stateId)
      .then((res) => {
        if (res && res?.data?.length > 0) {
          console.log('res univeristy name', res);
          const newData = res?.data?.map((ele) => {
            return {
              ...ele,
              label: ele?.universityName,
              value: ele?.universityId,
            };
          });
          setUniversityOption(newData);
        }
      })
      .catch((err) => {
        console.log(':Errror fetchAllStates', err);
      })
      .finally(() => {});
  };

  const handleChangeState = (e, index) => {
    const { value } = e.target;
    setFieldValue(`affiliations[${index}].state`, value);
    if (value) {
      getUniversityOptions(value, index);
    } else {
      // Clear university options if state is cleared
      setUniversityOption((prev) => {
        const updated = [...prev];
        updated[index] = [];
        return updated;
      });
      setFieldValue(`affiliations[${index}].university`, '');
    }
  };

  return (
    <Box>
      <FeildShower title="Academic Information" answered={answered} total={total} />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">3.1 Type of College{requireSpan()}</Typography>
            <FormControl component="fieldset">
              <RadioGroup
                sx={{ mt: 1, color: 'grey' }}
                row
                name="typeOfCollege"
                value={values.typeOfCollege}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <FormControlLabel
                  value="affiliated"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Affiliated College"
                />
                <FormControlLabel
                  value="autonomous"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Autonomous College"
                />
                <FormControlLabel
                  value="standalone"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Stand-alone Institution"
                />
              </RadioGroup>
            </FormControl>
            {values.typeOfCollege && (
              <Box display={'flex'} alignItems="center" justifyContent={'flex-start'} mt={5}>
                <MuiFileUploadComponent
                  name={'typeOfCollegeFile'}
                  value={values?.typeOfCollegeFile}
                  onClear={() => {
                    handleFileClear('typeOfCollegeFile');
                  }}
                  acceptedFileTypes=".pdf"
                  onFileSelect={(file, error) => handleFileSelect(file, error, 'typeOfCollegeFile')}
                  onUpload={async (file) => {
                    const response = await handleUpload(file);
                    if (response?.success) {
                      handleUploadSuccess(response, 'typeOfCollegeFile');
                      return response;
                    }
                  }}
                  maxFileSizeMB={values.typeOfCollegeFile || 10}
                  fullWidth
                  fError={errors?.typeOfCollegeFile}
                  onBlur={handleBlur}
                  title={'Choose a file'}
                  placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                />
              </Box>
            )}
          </Grid>

          {/* 3.2 SRA COLLEGE */}
          <Grid size={12}>
            <Typography variant="h6">
              3.2 Do the college offer any programmes recognized by Statutory Regulatory Authority
              (SRA)? (Mandatory for stand-alone / optional for others){requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <FormControl component="fieldset">
              <RadioGroup
                sx={{ mt: 1, color: 'grey' }}
                row
                name="isSRA"
                value={values.isSRA}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="Yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: 'grey' }} />}
                  label="No"
                />
              </RadioGroup>
            </FormControl>
          </Grid>
          {values.isSRA === 'yes' && (
            <>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h6">
                  SRA Recognition
                  <HelpTooltip title="(Upload SRA's approval document/s for each programme)" />
                </Typography>
                <SelectDropdown
                  fullWidth
                  label={'Select'}
                  name={'sraRecongnization'}
                  value={values['sraRecongnization']}
                  onChange={handleChange}
                  error={touched['sraRecongnization'] && Boolean(errors['sraRecongnization'])}
                  helperText={touched['sraRecongnization'] && errors['sraRecongnization']}
                  options={sraFirstOption}
                  sx={styeleTextDropdwon}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        borderRadius: '10px',
                        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                        mt: 1,
                        px: 14, // add horizontal padding
                        py: 5, // add vertical padding
                      },
                    },
                    MenuListProps: {
                      disablePadding: true, // remove default list padding
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box display={'flex'} alignItems="center" justifyContent={'flex-start'} mt={5}>
                  <MuiFileUploadComponent
                    name={'isSRAFile'}
                    value={values?.isSRAFile}
                    onClear={() => {
                      handleFileClear('isSRAFile');
                    }}
                    acceptedFileTypes=".pdf"
                    onFileSelect={(file, error) => handleFileSelect(file, error, 'isSRAFile')}
                    onUpload={async (file) => {
                      const response = await handleUpload(file);
                      if (response?.success) {
                        handleUploadSuccess(response, 'isSRAFile');
                        return response;
                      }
                    }}
                    maxFileSizeMB={values.doeotuFileSize}
                    fullWidth
                    fError={errors?.isSRAFile}
                    onBlur={handleBlur}
                    title={'Choose a file'}
                  />
                </Box>
              </Grid>
            </>
          )}
          {/* Name of the affiliating University */}
          <Grid item xs={12}>
            <Box>
              <Typography variant="h6">
                3.3 Name of the affiliating University(ies) and the state(s) in which the
                University(ies) is located (Not applicable to Stand-alone Institutions)
                {requireSpan()}
              </Typography>

              {Array.isArray(values.affiliations) &&
                values.affiliations.map((item, index) => (
                  <Grid
                    key={index}
                    container
                    spacing={2}
                    alignItems="center"
                    sx={{ borderBottom: '2px dashed #ccc', py: 1 }}
                  >
                    <Grid
                      size={{
                        xs: 12,
                        sm: 6,
                        md:
                          values.affiliations.length > 1 && index === values.affiliations.length - 1
                            ? 3
                            : 4,
                      }}
                    >
                      <Typography variant="h6">State</Typography>
                      <SelectDropdown
                        fullWidth
                        label="Select"
                        name={`affiliations[${index}].state`}
                        value={values?.state}
                        onChange={(e) => handleChangeState(e, index)}
                        onBlur={handleBlur}
                        error={Boolean(
                          touched.affiliations?.[index]?.state &&
                            errors.affiliations?.[index]?.state,
                        )}
                        helperText={
                          touched.affiliations?.[index]?.state &&
                          errors.affiliations?.[index]?.state
                        }
                        options={sateOp}
                        sx={textField}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <Typography variant="h6">University Name</Typography>
                      <SelectDropdown
                        fullWidth
                        label="Select"
                        name={`affiliations[${index}].university`}
                        value={item.university}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(
                          touched.affiliations?.[index]?.university &&
                            errors.affiliations?.[index]?.university,
                        )}
                        helperText={
                          touched.affiliations?.[index]?.university &&
                          errors.affiliations?.[index]?.university
                        }
                        options={universitynameOption}
                        sx={styeleTextDropdwon}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <Typography variant="h6">Latest Affiliation letter to be uploaded</Typography>
                      <MuiFileUploadComponent
                        name={`affiliations[${index}].file`}
                        value={item.file}
                        onClear={() => handleFileClear(`affiliations[${index}].file`)}
                        acceptedFileTypes=".pdf"
                        onFileSelect={(file, error) =>
                          handleFileSelect(file, error, `affiliations[${index}].file`)
                        }
                        onUpload={async (file) => {
                          const response = await handleUpload(file);
                          if (response?.success) {
                            handleUploadSuccess(response, `affiliations[${index}].file`);
                            return response;
                          }
                        }}
                        fullWidth
                        fError={errors?.affiliations?.[index]?.file}
                        onBlur={handleBlur}
                        title="Choose File"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 1 }} textAlign="right">
                      {values.affiliations.length > 1 &&
                        index === values.affiliations.length - 1 && (
                          <IconButton onClick={() => handleRemoveAffiliation(index)}>
                            <DeleteIcon color="error" />
                          </IconButton>
                        )}
                    </Grid>
                  </Grid>
                ))}

              <Box textAlign="center" mt={2}>
                <IconButton onClick={handleAddAffiliation} color="primary">
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>
          </Grid>
          <Grid size={6}>
            <Typography variant="h6">
              3.4 Specific Type of College(Discipline){requireSpan()}
              <HelpTooltip title={'Somthing need to Add here'} />
            </Typography>
            <SelectDropdown
              fullWidth
              label={'Select'}
              name={'specTypeOfCollege'}
              value={values['specTypeOfCollege']}
              onChange={handleChange}
              error={touched['specTypeOfCollege'] && Boolean(errors['specTypeOfCollege'])}
              helperText={touched['specTypeOfCollege'] && errors['specTypeOfCollege']}
              options={collegeByDisciplines}
              sx={styeleTextDropdwon}
              MenuProps={{
                PaperProps: {
                  sx: {
                    borderRadius: '10px',
                    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                    mt: 1,
                    px: 14, // add horizontal padding
                    py: 5, // add vertical padding
                  },
                },
                MenuListProps: {
                  disablePadding: true, // remove default list padding
                },
              }}
            />
          </Grid>
          {/*3.5 Recognition Details  */}
          <Grid size={12}>
            <Typography variant="h6">3.5 Recognition Details{requireSpan()}</Typography>
          </Grid>
          {ugcSections.map((section) => {
            const dateKey = `${section.name}Date`;
            return (
              <Grid size={{ xs: 12, sm: 6 }} key={section.name}>
                <Typography variant="h6" mb={1}>
                  {section.label}
                </Typography>

                <FormControl component="fieldset">
                  <RadioGroup
                    row
                    name={section.name}
                    value={values[section.name]}
                    onChange={handleChange}
                    sx={{ color: 'grey' }}
                  >
                    {['yes', 'no', 'notapplicable'].map((option) => (
                      <FormControlLabel
                        key={option}
                        value={option}
                        control={<Radio sx={{ color: 'grey' }} />}
                        label={
                          option === 'notapplicable'
                            ? 'Not applicable'
                            : option.charAt(0).toUpperCase() + option.slice(1)
                        }
                      />
                    ))}
                  </RadioGroup>
                </FormControl>

                {section.showFileAndDate && values[section.name] === 'yes' && (
                  <>
                    {/* File Upload */}
                    <Box display="flex" mt={1}>
                      <MuiFileUploadComponent
                        name={`${section.name}File`}
                        value={values?.[`${section.name}File`]}
                        onClear={() => {
                          handleFileClear(`${section.name}File`);
                        }}
                        acceptedFileTypes=".pdf"
                        onFileSelect={(file, error) =>
                          handleFileSelect(file, error, `${section.name}File`)
                        }
                        onUpload={async (file) => {
                          const response = await handleUpload(file);
                          if (response?.success) {
                            handleUploadSuccess(response, `${section.name}File`);
                            return response;
                          }
                        }}
                        maxFileSizeMB={values.uploadUGCFileSize}
                        fullWidth
                        fError={errors?.[`${section.name}File`]}
                        onBlur={handleBlur}
                        title={section.label}
                      />
                    </Box>

                    {/* Date Picker */}
                    <Box>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <Box mt={2}>
                          <MonthYearPicker
                            name={dateKey}
                            label="Select date (MM-YYYY)"
                            value={values?.[dateKey] || null}
                            onChange={(field, newValue) => setFieldValue(field, newValue)}
                            onBlur={handleBlur}
                            error={touched?.[dateKey] && Boolean(errors?.[dateKey])}
                            helperText={touched?.[dateKey] && errors?.[dateKey]}
                            minDate={minYear}
                            maxDate={maxYear}
                          />
                        </Box>
                      </LocalizationProvider>
                    </Box>
                  </>
                )}
              </Grid>
            );
          })}

          {/*   3.6 Programme Details?*/}
          <Grid size={12}>
            <Typography variant="h6">3.6 Programme Details?{requireSpan()}</Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1" pb={2}>
                Number of programmes (level-wise).
              </Typography>

              {formik.values.programmes.map((prog, pIndex) => (
                <Box key={`programme-${pIndex}`}>
                  <Grid
                    container
                    spacing={2}
                    alignItems="center"
                    justifyContent={'center'}
                    sx={{ borderBottom: '2px dashed #ccc', py: 1 }}
                  >
                    <Grid size={6}>
                      <Typography variant="subtitle1">Level</Typography>
                      <SelectDropdown
                        autoComplete="off"
                        fullWidth
                        // label="Level"
                        name={`programmes[${pIndex}].level`}
                        value={prog.level}
                        onChange={(e) => handleProgrammeChange(pIndex, 'level', e.target.value)}
                        onBlur={formik.handleBlur}
                        error={
                          Boolean(formik.errors.programmes?.[pIndex]?.level) &&
                          Boolean(formik.touched.programmes?.[pIndex]?.level)
                        }
                        // options={programmelevel}
                        helperText={
                          formik.touched.programmes?.[pIndex]?.level &&
                          formik.errors.programmes?.[pIndex]?.level
                        }
                        options={levelOption.filter(
                          (opt) => !selectedLevels.includes(opt.value) || opt.value === prog.level,
                        )}
                        sx={styeleTextDropdwon}
                      />
                    </Grid>

                    <Grid size={6}>
                      <Typography variant="subtitle1">No. of Programmes</Typography>
                      <TextField
                        autoComplete="off"
                        fullWidth
                        // label="No. of Programmes"
                        name={`programmes[${pIndex}].numberOfProgrammes`}
                        value={prog.numberOfProgrammes}
                        onChange={(e) =>
                          handleProgrammeChange(pIndex, 'numberOfProgrammes', e.target.value)
                        }
                        onInput={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, '');
                          if (parseInt(val, 10) > 10) {
                            e.target.value = '10';
                          } else {
                            e.target.value = val;
                          }
                        }}
                        onBlur={formik.handleBlur}
                        error={
                          Boolean(formik.errors.programmes?.[pIndex]?.numberOfProgrammes) &&
                          Boolean(formik.touched.programmes?.[pIndex]?.numberOfProgrammes)
                        }
                        helperText={
                          formik.touched.programmes?.[pIndex]?.numberOfProgrammes &&
                          formik.errors.programmes?.[pIndex]?.numberOfProgrammes
                        }
                        sx={textField}
                      />
                    </Grid>

                    <Grid size={2}>
                      {pIndex === formik.values.programmes.length - 1 && (
                        <Box display={'flex'} justifyContent={'center'} alignItems={'center'}>
                          <IconButton
                            onClick={handleAddProgramme}
                            sx={{
                              borderRadius: '5px',
                              px: '10px',
                              mr: 1,
                            }}
                            color="primary"
                          >
                            <AddIcon />
                          </IconButton>
                          {pIndex !== 0 && (
                            <IconButton
                              onClick={() => handleRemoveProgramme(pIndex)}
                              sx={{
                                ml: 1,
                                borderRadius: '5px',
                                px: '10px',
                              }}
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                          )}
                        </Box>
                      )}
                    </Grid>

                    {/* Discipline Section */}
                    <Grid size={12}>
                      <Box>
                        {prog.disciplines.map((d, dIndex) => (
                          <Box
                            border={1}
                            p={2}
                            borderRadius={2}
                            mt={1}
                            key={`disc-${pIndex}-${dIndex}`}
                          >
                            <Grid container spacing={2}>
                              <Grid size={12}>
                                <Typography variant="subtitle1" mt={2}>
                                  List of Programmes {dIndex + 1}
                                </Typography>
                              </Grid>

                              {/* Degree (Select) */}
                              <Grid size={{ xs: 12, md: 4, xl: 2, lg: 4, sm: 4 }}>
                                <Typography variant="subtitle1">Degree</Typography>
                                <SelectDropdown
                                  autoComplete="off"
                                  fullWidth
                                  name={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                  value={d.degree}
                                  onChange={(e) =>
                                    handleDisciplineChange(pIndex, dIndex, 'degree', e.target.value)
                                  }
                                  onBlur={formik.handleBlur}
                                  error={
                                    Boolean(
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.degree,
                                    ) &&
                                    Boolean(
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.degree,
                                    )
                                  }
                                  helperText={
                                    formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.degree &&
                                    formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.degree
                                  }
                                  options={values.programmes[pIndex].degreeOptions || []}
                                  sx={styeleTextDropdwon}
                                />
                              </Grid>
                              {/* Specialization (Text) */}
                              <Grid size={{ xs: 12, md: 4, xl: 2, lg: 4, sm: 4 }}>
                                <Typography variant="subtitle1">Specialization</Typography>
                                <TextField
                                  fullWidth
                                  name={`programmes[${pIndex}].disciplines[${dIndex}].specialization`}
                                  value={d.specialization}
                                  onChange={(e) =>
                                    handleDisciplineChange(
                                      pIndex,
                                      dIndex,
                                      'specialization',
                                      e.target.value,
                                    )
                                  }
                                  onBlur={formik.handleBlur}
                                  error={
                                    Boolean(
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.specialization,
                                    ) &&
                                    Boolean(
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.specialization,
                                    )
                                  }
                                  helperText={
                                    formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.specialization &&
                                    formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.specialization
                                  }
                                  sx={textField}
                                />
                              </Grid>

                              {/* Department (Text) */}
                              <Grid size={{ xs: 12, md: 4, xl: 2, lg: 4, sm: 4 }}>
                                <Typography variant="subtitle1">Department</Typography>
                                <TextField
                                  fullWidth
                                  name={`programmes[${pIndex}].disciplines[${dIndex}].department`}
                                  value={d.department}
                                  onChange={(e) =>
                                    handleDisciplineChange(
                                      pIndex,
                                      dIndex,
                                      'department',
                                      e.target.value,
                                    )
                                  }
                                  onBlur={formik.handleBlur}
                                  error={
                                    Boolean(
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.department,
                                    ) &&
                                    Boolean(
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.department,
                                    )
                                  }
                                  helperText={
                                    formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.department &&
                                    formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.department
                                  }
                                  sx={textField}
                                />
                              </Grid>

                              {/*University Affliated to*/}
                              <Grid size={{ xs: 12, md: 4, xl: 2, lg: 4, sm: 4 }}>
                                <Typography variant="subtitle1">
                                  University affiliated to
                                </Typography>
                                <TextField
                                  fullWidth
                                  name={`programmes[${pIndex}].disciplines[${dIndex}].universityAffiliated`}
                                  value={d.universityAffiliated}
                                  onChange={(e) =>
                                    handleDisciplineChange(
                                      pIndex,
                                      dIndex,
                                      'universityAffiliated',
                                      e.target.value,
                                    )
                                  }
                                  onBlur={formik.handleBlur}
                                  error={
                                    Boolean(
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.universityAffiliated,
                                    ) &&
                                    Boolean(
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.universityAffiliated,
                                    )
                                  }
                                  helperText={
                                    formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.universityAffiliated &&
                                    formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.universityAffiliated
                                  }
                                  sx={textField}
                                />
                              </Grid>

                              {/* SRA Recognition (Text) */}
                              <Grid size={{ xs: 12, md: 4, xl: 2, lg: 4, sm: 4 }}>
                                <Typography variant="subtitle1">SRA Recognition</Typography>
                                <TextField
                                  fullWidth
                                  name={`programmes[${pIndex}].disciplines[${dIndex}].SRARecognition`}
                                  value={d.SRARecognition}
                                  onChange={(e) =>
                                    handleDisciplineChange(
                                      pIndex,
                                      dIndex,
                                      'SRARecognition',
                                      e.target.value,
                                    )
                                  }
                                  onBlur={formik.handleBlur}
                                  error={
                                    Boolean(
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.SRARecognition,
                                    ) &&
                                    Boolean(
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                        ?.SRARecognition,
                                    )
                                  }
                                  helperText={
                                    formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.SRARecognition &&
                                    formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]
                                      ?.SRARecognition
                                  }
                                  sx={textField}
                                />
                              </Grid>

                              {/* Status of Affiliation (Select) */}
                              <Grid size={{ xs: 12, md: 4, xl: 2, lg: 4, sm: 4 }}>
                                <Typography variant="subtitle1">Status of Affiliation</Typography>
                                <SelectDropdown
                                  autoComplete="off"
                                  fullWidth
                                  name={`programmes[${pIndex}].disciplines[${dIndex}].StatusOfAffilation`}
                                  value={d['StatusOfAffilation']}
                                  onChange={(e) =>
                                    handleDisciplineChange(
                                      pIndex,
                                      dIndex,
                                      'StatusOfAffilation',
                                      e.target.value,
                                    )
                                  }
                                  onBlur={formik.handleBlur}
                                  error={
                                    Boolean(
                                      formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                        'StatusOfAffilation'
                                      ],
                                    ) &&
                                    Boolean(
                                      formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                        'StatusOfAffilation'
                                      ],
                                    )
                                  }
                                  helperText={
                                    formik.touched.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                      'StatusOfAffilation'
                                    ] &&
                                    formik.errors.programmes?.[pIndex]?.disciplines?.[dIndex]?.[
                                      'StatusOfAffilation'
                                    ]
                                  }
                                  options={statusOfAffilation}
                                  sx={styeleTextDropdwon}
                                />
                              </Grid>
                            </Grid>
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
